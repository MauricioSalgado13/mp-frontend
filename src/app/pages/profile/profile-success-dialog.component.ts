import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-profile-success-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <div class="success-dialog">
      <h2>Éxito</h2>
      <p>Los cambios se guardaron correctamente.</p>
      <div class="actions">
        <button mat-flat-button color="primary" (click)="close()">Cerrar</button>
      </div>
    </div>
  `,
  styles: [
    `.success-dialog { padding: 16px; max-width: 320px; }`,
    `.actions { display:flex; justify-content:flex-end; margin-top:12px; }`
  ]
})
export class ProfileSuccessDialogComponent {
  constructor(private dialogRef: MatDialogRef<ProfileSuccessDialogComponent>) {}
  close() { this.dialogRef.close(); }
}
