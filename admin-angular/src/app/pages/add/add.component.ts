import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FoodService } from '../../core/services/food.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
    selector: 'app-add',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './add.component.html',
    styleUrls: ['./add.component.css']
})
export class AddComponent {
    image: File | null = null;
    imagePreview: string = '';

    data = {
        name: '',
        description: '',
        price: '',
        category: 'Salad'
    };

    constructor(
        private foodService: FoodService,
        private toastService: ToastService
    ) { }

    onImageChange(event: Event): void {
        const input = event.target as HTMLInputElement;
        if (input.files && input.files.length > 0) {
            this.image = input.files[0];
            const reader = new FileReader();
            reader.onload = () => {
                this.imagePreview = reader.result as string;
            };
            reader.readAsDataURL(this.image);
        }
    }

    onSubmit(): void {
        if (!this.image) {
            this.toastService.error('Please select an image');
            return;
        }

        const formData = new FormData();
        formData.append("name", this.data.name);
        formData.append("description", this.data.description);
        formData.append("price", this.data.price);
        formData.append("category", this.data.category);
        formData.append("image", this.image);

        this.foodService.addFood(formData).subscribe({
            next: (response: any) => {
                if (response.success) {
                    this.data = {
                        name: '',
                        description: '',
                        price: '',
                        category: 'Salad'
                    };
                    this.image = null;
                    this.imagePreview = '';
                    this.toastService.success(response.message || 'Food added successfully');
                } else {
                    this.toastService.error(response.message || 'Error adding food');
                }
            },
            error: (err: any) => {
                this.toastService.error('Error: ' + err.message);
            }
        });
    }
}
