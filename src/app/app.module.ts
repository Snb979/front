import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { HighStockChartComponent } from './inventory/high-stock-chart/high-stock-chart.component';
import { AppComponent } from './app.component';
import { InventoryComponent } from './inventory/inventory.component';
import { LowStockChartComponent } from './inventory/low-stock-chart/low-stock-chart.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { ExploreComponent } from './explore/explore.component';
import { LayoutComponent } from './layout/layout/layout.component';
import { AppRoutingModule } from './app-routing.module';

@NgModule({
  declarations: [
    AppComponent,
    InventoryComponent,
    LowStockChartComponent,
    HighStockChartComponent,
    NavbarComponent,
    FooterComponent,
    ExploreComponent,
    LayoutComponent
  ],
  imports: [
    BrowserModule, 
    FormsModule, 
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}