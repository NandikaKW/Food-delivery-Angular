import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-explore-menu',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './explore-menu.component.html',
    styleUrls: ['./explore-menu.component.css']
})
export class ExploreMenuComponent {
    @Input() category: string = 'All';
    //event travels to the parent because of this line
    @Output() categoryChange = new EventEmitter<string>();

    menu_list = [
        { menu_name: "Salad", menu_image: "assets/menu_1.png" },
        { menu_name: "Rolls", menu_image: "assets/menu_2.png" },
        { menu_name: "Deserts", menu_image: "assets/menu_3.png" },
        { menu_name: "Sandwich", menu_image: "assets/menu_4.png" },
        { menu_name: "Cake", menu_image: "assets/menu_5.png" },
        { menu_name: "Pure Veg", menu_image: "assets/menu_6.png" },
        { menu_name: "Pasta", menu_image: "assets/menu_7.png" },
        { menu_name: "Noodles", menu_image: "assets/menu_8.png" }
    ];

    setCategory(item: string): void {
        this.categoryChange.emit(this.category === item ? "All" : item);
    }
}
