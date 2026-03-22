import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { HeaderComponent } from '../../shared/components/header/header.component';
import { ExploreMenuComponent } from '../../shared/components/explore-menu/explore-menu.component';
import { FoodDisplayComponent } from '../../shared/components/food-display/food-display.component';
import { AppDownloadComponent } from '../../shared/components/app-download/app-download.component';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [
        CommonModule,
        // HeaderComponent,
        ExploreMenuComponent,
        FoodDisplayComponent,
        AppDownloadComponent
    ],
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent {
  category: string = 'All';

  onCategoryChange(newCategory: string): void {
    this.category = newCategory;
  }

  viewMenu(): void {
    //scrolls to explore menu section when button clicked
    const element = document.getElementById('explore-menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
