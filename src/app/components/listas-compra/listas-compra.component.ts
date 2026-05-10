import { Component, OnInit } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { ListasCompraService } from '../../services/listas-compra.service';
import { Observable } from 'rxjs';
import { ListaCompra } from '../../models/lista-compra';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { EditarListaComponent } from '../../dialogs/editar-lista/editar-lista.component';
import { DialogQuestionComponent } from '../../dialogs/dialog-question/dialog-question.component';

@Component({
  selector: 'app-listas-compra',
  standalone: true,
  imports: [
    CommonModule,
    MatListModule,
    RouterModule,
    MatMenuModule,
    MatIconModule,
    MatButtonModule,
  ],
  templateUrl: './listas-compra.component.html',
  styleUrl: './listas-compra.component.scss',
})
export class ListasCompraComponent implements OnInit {
  public listasCompra$!: Observable<ListaCompra[]>;

  constructor(
    private dialog: MatDialog,
    private listasCompraService: ListasCompraService
  ) {}

  ngOnInit(): void {
    this.listasCompra$ = this.listasCompraService.getListasCompra();
  }

  abrirEliminarListaCompra(id: string | undefined) {
    const dialog = this.dialog.open(DialogQuestionComponent, {
      //data: listaCompra.nombre
    });
  }

  abrirEditarListaCompra(listaCompra: ListaCompra | undefined) {

      if (!listaCompra) {
        console.error('listaCompra is undefined');
        return;
      }

      const dialog = this.dialog.open(EditarListaComponent, {
        data: listaCompra.nombre
      });

      dialog.afterClosed().subscribe({
        next: async (nombreLista: string) => {
          if (nombreLista && nombreLista.length > 0) {
            listaCompra.nombre = nombreLista;
            await this.listasCompraService.updateListaCompra(listaCompra);
          }
        },
        error: (error) => {
          console.error('Error al abrir el dialogo', error);
        },
      });
  }
}
