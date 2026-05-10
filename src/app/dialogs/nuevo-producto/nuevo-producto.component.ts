import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-nuevo-producto',
  standalone: true,
  imports: [FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './nuevo-producto.component.html',
  styleUrl: './nuevo-producto.component.scss'
})
export class NuevoProductoComponent {
  public datosProducto = {
    nombre: '', 
    unidades: 1,
    marcado: false,
  };

  constructor(private dialog: MatDialogRef<NuevoProductoComponent>) {}

  public clickCancelar(){
    this.dialog.close();
  }

}
