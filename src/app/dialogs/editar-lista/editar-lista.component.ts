import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-editar-lista',
  standalone: true,
  imports: [
    MatDialogModule,
    FormsModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
  ],
  templateUrl: './editar-lista.component.html',
  styleUrl: './editar-lista.component.scss',
})
export class EditarListaComponent {
  constructor(
    private dialog: MatDialogRef<EditarListaComponent>,
    @Inject(MAT_DIALOG_DATA) public nombreLista: string
  ) {}

  clickCancelar(): void {
    this.dialog.close();
  }
}
