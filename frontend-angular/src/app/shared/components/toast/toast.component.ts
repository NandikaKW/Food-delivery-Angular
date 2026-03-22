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
          <div class="toast-icon">
            @if (toast.type === 'success') {
              <i class="fas fa-check-circle"></i>
            } @else if (toast.type === 'error') {
              <i class="fas fa-exclamation-circle"></i>
            } @else {
              <i class="fas fa-info-circle"></i>
            }
          </div>
          <div class="toast-content">
            <div class="toast-message">{{ toast.message }}</div>
          </div>
          <div class="toast-close">
            <i class="fas fa-times"></i>
          </div>
          <div class="toast-progress"></div>
        </div>
      }
    </div>
  `,
    styles: [`
    .toast-container {
      position: fixed;
      top: 90px;
      right: 24px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 12px;
      max-width: 380px;
    }

    .toast {
      background: white;
      border-radius: 12px;
      padding: 16px;
      box-shadow: 0 10px 30px -5px rgba(0, 0, 0, 0.15);
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      animation: slideIn 0.3s ease-out;
      position: relative;
      overflow: hidden;
      border-left: none;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .toast::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0));
      pointer-events: none;
    }

    .toast.success {
      background: #f0f9f0;
      border: 1px solid #96c181;
    }

    .toast.error {
      background: #fff5f5;
      border: 1px solid #ffb5b5;
    }

    .toast.info {
      background: #f0f7ff;
      border: 1px solid #a0c4ff;
    }

    .toast-icon {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.1rem;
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

    .toast-content {
      flex: 1;
    }

    .toast-message {
      color: #2d3e2d;
      font-size: 0.95rem;
      font-weight: 500;
      line-height: 1.4;
    }

    .toast-close {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #8ba08b;
      font-size: 0.9rem;
      transition: all 0.2s ease;
    }

    .toast-close:hover {
      background: rgba(0, 0, 0, 0.05);
      color: #2c5e2c;
    }

    .toast-progress {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background: rgba(0, 0, 0, 0.05);
      animation: progress 3s linear forwards;
    }

    .toast.success .toast-progress {
      background: #96c181;
    }

    .toast.error .toast-progress {
      background: #ff8a8a;
    }

    .toast.info .toast-progress {
      background: #7aa3ff;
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

    @keyframes progress {
      from { width: 100%; }
      to { width: 0%; }
    }

    @media (max-width: 600px) {
      .toast-container {
        top: 70px;
        right: 16px;
        left: 16px;
        max-width: none;
      }

      .toast {
        padding: 14px;
      }
    }
  `]
})
export class ToastComponent {
    constructor(public toastService: ToastService) { }
}
