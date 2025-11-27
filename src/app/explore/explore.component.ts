import { Component, OnInit } from '@angular/core';
import { ApiService } from '../core/api.service';
import { trigger, transition, style, animate, stagger } from '@angular/animations';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
  status: string;
}

@Component({
  selector: 'app-explore',
  templateUrl: './explore.component.html',
  styleUrls: ['./explore.component.scss'],
  animations: [
    trigger('fadeInStagger', [
      transition('* <=> *', [
        stagger(50, [
          transition(':enter', [
            style({ opacity: 0, transform: 'translateY(20px)' }),
            animate('600ms cubic-bezier(0.4, 0, 0.2, 1)',
              style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ])
      ])
    ]),
    trigger('expandCollapse', [
      transition(':enter', [
        style({ opacity: 0, height: 0 }),
        animate('300ms ease-out', style({ opacity: 1, height: '*' }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, height: 0 }))
      ])
    ])
  ]
})
export class ExploreComponent implements OnInit {
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  selectedProduct: Product | null = null;
  showDetailModal = false;

  // Filters
  searchTerm = '';
  sortBy = 'name';
  priceRange = { min: 0, max: 1000 };
  selectedStatus = 'all';
  viewMode: 'grid' | 'list' = 'grid';

  // Pagination
  currentPage = 1;
  itemsPerPage = 12;

  // Loading
  isLoading = true;
  error: string | null = null;

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.api.getItems(true).subscribe({
      next: (response: any) => {
        this.allProducts = response.data || [];
        this.applyFilters();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.error = 'Error al cargar productos';
        this.isLoading = false;
      }
    });
  }

  applyFilters(): void {
    this.filteredProducts = this.allProducts.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesPrice = product.price >= this.priceRange.min && product.price <= this.priceRange.max;
      const matchesStatus = this.selectedStatus === 'all' || product.status === this.selectedStatus;

      return matchesSearch && matchesPrice && matchesStatus;
    });

    this.sortProducts();
    this.currentPage = 1;
  }

  sortProducts(): void {
    switch (this.sortBy) {
      case 'price-low':
        this.filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        this.filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'quantity':
        this.filteredProducts.sort((a, b) => b.quantity - a.quantity);
        break;
      default:
        this.filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }
  }

  get paginatedProducts(): Product[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.filteredProducts.slice(start, end);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredProducts.length / this.itemsPerPage);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  openProductDetail(product: Product): void {
    this.selectedProduct = product;
    this.showDetailModal = true;
    document.body.style.overflow = 'hidden';
  }

  closeProductDetail(): void {
    this.showDetailModal = false;
    this.selectedProduct = null;
    document.body.style.overflow = 'auto';
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.sortBy = 'name';
    this.priceRange = { min: 0, max: 1000 };
    this.selectedStatus = 'all';
    this.applyFilters();
  }

  getStockStatus(quantity: number): string {
    if (quantity === 0) return 'Agotado';
    if (quantity < 10) return 'Bajo stock';
    return 'Disponible';
  }

  getStockColor(quantity: number): string {
    if (quantity === 0) return 'error';
    if (quantity < 10) return 'warning';
    return 'success';
  }
}