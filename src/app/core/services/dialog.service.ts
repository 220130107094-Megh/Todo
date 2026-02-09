import { Injectable, signal } from '@angular/core';

export interface ConfirmDialogOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
}

@Injectable({ providedIn: 'root' })
export class DialogService {
  private _isOpen = signal(false);
  private _options = signal<ConfirmDialogOptions | null>(null);
  private _result: ((confirmed: boolean) => void) | null = null;

  readonly isOpen = this._isOpen;
  readonly options = this._options;

  confirm(options: ConfirmDialogOptions): Promise<boolean> {
    return new Promise((resolve) => {
      this._isOpen.set(true);
      this._options.set(options);
      this._result = (confirmed: boolean) => {
        this.close();
        resolve(confirmed);
      };
    });
  }

  onConfirm() {
    if (this._result) {
      this._result(true);
    }
  }

  onCancel() {
    if (this._result) {
      this._result(false);
    }
  }

  close() {
    this._isOpen.set(false);
    this._options.set(null);
  }
}
