import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="toast" [ngClass]="toast.type" (click)="toastService.remove(toast.id)">
          <span class="toast-icon">
            @if (toast.type === 'success') {
              <i class="fas fa-check-circle"></i>
            } @else if (toast.type === 'error') {
              <i class="fas fa-exclamation-circle"></i>
            } @else {
              <i class="fas fa-info-circle"></i>
            }
          </span>
          <span class="toast-message">{{ toast.message }}</span>
          <span class="toast-close">
            <i class="fas fa-times"></i>
          </span>
        </div>
      }
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 12px;
      max-width: 400px;
    }

    .toast {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 20px;
      background: white;
      color: #2d3e2d;
      border-radius: 12px;
      box-shadow: 0 10px 30px -5px rgba(0, 0, 0, 0.15);
      min-width: 320px;
      max-width: 400px;
      cursor: pointer;
      animation: slideIn 0.3s ease-out;
      border: 1px solid;
      backdrop-filter: blur(10px);
      font-family: 'Inter', sans-serif;
    }

    .toast.success {
      border-color: #96c181;
      background: linear-gradient(135deg, #ffffff, #f5faf5);
    }

    .toast.error {
      border-color: #ff8a8a;
      background: linear-gradient(135deg, #ffffff, #fff5f5);
    }

    .toast.info {
      border-color: #7aa3ff;
      background: linear-gradient(135deg, #ffffff, #f5f9ff);
    }

    .toast-icon {
      font-size: 1.3rem;
      display: flex;
      align-items: center;
    }

    .toast.success .toast-icon {
      color: #96c181;
    }

    .toast.error .toast-icon {
      color: #ff8a8a;
    }

    .toast.info .toast-icon {
      color: #7aa3ff;
    }

    .toast-message {
      flex: 1;
      font-size: 0.95rem;
      font-weight: 500;
      text-transform: lowercase;
    }

    .toast-close {
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      color: #8ba08b;
      font-size: 0.9rem;
      transition: all 0.2s ease;
    }

    .toast-close:hover {
      background: rgba(0, 0, 0, 0.05);
      color: #2c5e2c;
    }

    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    @media (max-width: 600px) {
      .toast-container {
        top: 10px;
        right: 10px;
        left: 10px;
        max-width: none;
      }

      .toast {
        min-width: auto;
        width: 100%;
        padding: 14px 16px;
      }
    }
  `]
})
export class ToastComponent {
  constructor(public toastService: ToastService) { }
}