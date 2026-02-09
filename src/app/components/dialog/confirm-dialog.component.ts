import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogService } from '../../core/services/dialog.service';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="dialogService.isOpen()" class="dialog-overlay">
      <div class="dialog-box">
        <h2>{{ dialogService.options()?.title }}</h2>
        <p>{{ dialogService.options()?.message }}</p>
        <div class="dialog-actions">
          <button class="btn btn-cancel" (click)="dialogService.onCancel()">
            {{ dialogService.options()?.cancelText || 'Cancel' }}
          </button>
          <button class="btn btn-confirm" (click)="dialogService.onConfirm()">
            {{ dialogService.options()?.confirmText || 'Confirm' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dialog-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 999;
      animation: fadeIn 0.2s ease-out;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    .dialog-box {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      max-width: 400px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      animation: scaleIn 0.2s ease-out;
    }

    @keyframes scaleIn {
      from {
        transform: scale(0.95);
        opacity: 0;
      }
      to {
        transform: scale(1);
        opacity: 1;
      }
    }

    h2 {
      margin: 0 0 1rem 0;
      color: #111827;
      font-size: 1.25rem;
    }

    p {
      margin: 0 0 1.5rem 0;
      color: #6b7280;
      font-size: 0.95rem;
      line-height: 1.5;
    }

    .dialog-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      border: none;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      font-size: 0.9rem;
    }

    .btn-cancel {
      background: #f3f4f6;
      color: #374151;
    }

    .btn-cancel:hover {
      background: #e5e7eb;
    }

    .btn-confirm {
      background: #ef4444;
      color: white;
    }

    .btn-confirm:hover {
      background: #dc2626;
    }
  `]
})
export class ConfirmDialogComponent {
  constructor(public dialogService: DialogService) {}
}
