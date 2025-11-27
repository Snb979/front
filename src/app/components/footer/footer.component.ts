import { Component } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('600ms 200ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  footerLinks = {
    product: [
      { label: 'Características', href: '#' },
      { label: 'Precios', href: '#' },
      { label: 'Seguridad', href: '#' }
    ],
    company: [
      { label: 'Acerca de', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Trabajos', href: '#' }
    ],
    resources: [
      { label: 'Documentación', href: '#' },
      { label: 'API', href: '#' },
      { label: 'Comunidad', href: '#' }
    ]
  };

  socialLinks = [
    { icon: '𝕏', href: '#', label: 'Twitter' },
    { icon: 'f', href: '#', label: 'Facebook' },
    { icon: '◼', href: '#', label: 'LinkedIn' },
    { icon: '📷', href: '#', label: 'Instagram' }
  ];
}