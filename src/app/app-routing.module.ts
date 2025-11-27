import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout/layout.component';
import { ExploreComponent } from './explore/explore.component';
import { InventoryComponent } from './inventory/inventory.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      // Rutas públicas
      { path: '', redirectTo: '/explore', pathMatch: 'full' },
      { path: 'explore', component: ExploreComponent },
      { path: 'inventory', component: InventoryComponent },

      // Catch-all para rutas no definidas
      { path: '**', redirectTo: '/explore' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
