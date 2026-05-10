import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-nueva-lista',
  standalone: true,
  imports: [
    MatDialogModule,
    FormsModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
  ],
  templateUrl: './nueva-lista.component.html',
  styleUrl: './nueva-lista.component.scss',
})
export class NuevaListaComponent {
  public nombreLista: string = '';

  constructor(private dialog: MatDialogRef<NuevaListaComponent>) {}

  clickCancelar(): void {
    this.dialog.close();
  }
}
