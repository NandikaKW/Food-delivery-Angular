import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoadingService } from '../../../core/services/loading.service';

@Component({
    selector: 'app-spinner',
    standalone: true,
    imports: [CommonModule],
    template: `
    @if (loadingService.isLoading()) {
      <div class="spinner-overlay">
        <div class="spinner-container">
          <div class="spinner"></div>
          <div class="spinner-text">loading...</div>
        </div>
      </div>
    }
  `,
    styles: [`
    .spinner-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(5px);
      z-index: 9999;
      display: flex;
      justify-content: center;
      align-items: center;
      animation: fadeIn 0.2s ease;
    }

    .spinner-container {
      background: white;
      padding: 2rem 3rem;
      border-radius: 24px;
      box-shadow: 0 20px 40px -10px rgba(44, 94, 44, 0.2);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;
      border: 1px solid #e0f0e0;
      animation: scaleIn 0.3s ease;
    }

    .spinner {
      width: 60px;
      height: 60px;
      border: 4px solid #e8f3e8;
      border-top: 4px solid #96c181;
      border-right: 4px solid #96c181;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    .spinner-text {
      color: #2c5e2c;
      font-size: 1rem;
      font-weight: 500;
      letter-spacing: 0.5px;
      text-transform: lowercase;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes scaleIn {
      from {
        transform: scale(0.9);
        opacity: 0;
      }
      to {
        transform: scale(1);
        opacity: 1;
      }
    }

    @media (max-width: 600px) {
      .spinner-container {
        padding: 1.5rem 2rem;
      }
      
      .spinner {
        width: 50px;
        height: 50px;
      }
    }
  `]
})
export class SpinnerComponent {
    constructor(public loadingService: LoadingService) { }
}
