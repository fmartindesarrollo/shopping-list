import { Component, OnDestroy, OnInit } from '@angular/core';
import { Producto } from '../../models/producto';
import { ListasCompraService } from '../../services/listas-compra.service';
import { ActivatedRoute, Params } from '@angular/router';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { NuevoProductoComponent } from '../../dialogs/nuevo-producto/nuevo-producto.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [
    CommonModule,
    MatListModule,
    MatDialogModule,
    MatIconModule,
    MatMenuModule,
    MatButtonModule,
  ],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.scss',
})
export class ProductosComponent implements OnInit, OnDestroy {
  public productos?: Producto[];
  public noHayListaSeleccionada: boolean = true;
  private subscriptionProductos!: Subscription;
  private idLista: string = '';

  constructor(
    private listasCompraService: ListasCompraService,
    private route: ActivatedRoute,
    private dialog: MatDialog
  ) {
    console.log('Constructor de ProductosComponent');
  }

  ngOnInit(): void {
    this.subscriptionProductos = this.route.params.subscribe({
      next: (params: Params) => {
        console.log('ID de la lista seleccionada:', params['id']);
        this.idLista = params['id'];
        if (Object.keys(params).length === 0) {
          console.log('No hay lista seleccionada');
          this.noHayListaSeleccionada = true;
        } else {
          console.log('ID de la lista seleccionada:', params['id']);
          this.noHayListaSeleccionada = false;
          this.listasCompraService
            .getProductosFromListaCompra(params['id'])
            .subscribe({
              next: (productos: Producto[]) => {
                this.productos = productos;
              },
              error: (error) => {
                console.error('Error al obtener los productos:', error);
              },
            });
        }
      },
    });
  }

  abrirDialogoNuevoProducto(): void {
    // Abre un diálogo para agregar un nuevo producto a una lista de compras
    const dialog = this.dialog.open(NuevoProductoComponent);

    // Se subcribe al evento de cierre del diálogo
    dialog.afterClosed().subscribe({
      // Cuando el diálogo se cierra, se obtiene el resultado
      // Si el resultado tiene valor (El usuario ingresó y confirmó un producto), se agrega el producto a la lista de compras
      next: async (result: any) => {
        if (result) {
          console.log('Producto seleccionado:', result);
          console.log('ID de la lista:', this.idLista);
          //Cuando usas await, estás indicando que la ejecución debe esperar hasta que addProductoToListaCompra
          // termine antes de continuar con el flujo del código
          await this.listasCompraService.addProductoToListaCompra(
            this.idLista,
            result as Producto
          );
        }
      },
      error: (error) => console.error('Error al abrir el diálogo:', error),
    });
  }

  abrirEliminarProducto() {
    throw new Error('Method not implemented.');
  }
  abrirEditarProducto() {
    throw new Error('Method not implemented.');
  }

  onSelect(producto: Producto): void {
    const idProducto = producto.id;
    console.log('ID del producto seleccionado:', idProducto);
    console.log('Producto seleccionado:', producto);
    // Método que se ejecuta cuando se selecciona un producto de la lista
    if (idProducto) {
      producto.marcado = !producto.marcado;
      this.listasCompraService.updateProductoFromListaCompra(
        this.idLista,
        idProducto,
        producto
      );
    } else {
      console.error(
        'El idProducto es undefined y no se puede actualizar el producto.'
      );
    }
  }
  ngOnDestroy(): void {
    this.subscriptionProductos.unsubscribe();
  }
}
