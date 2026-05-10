import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { AsyncPipe } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { ListasCompraComponent } from './components/listas-compra/listas-compra.component';
import { ListasCompraService } from './services/listas-compra.service';
import { MatDialog } from '@angular/material/dialog';
import { NuevaListaComponent } from './dialogs/nueva-lista/nueva-lista.component';
import { ListaCompra } from './models/lista-compra';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    AsyncPipe,
    ListasCompraComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private breakpointObserver = inject(BreakpointObserver);

  constructor(
    private dialog: MatDialog,
    private listasCompraService: ListasCompraService
  ) {}

  isHandset$: Observable<boolean> = this.breakpointObserver
    .observe(Breakpoints.Handset)
    .pipe(
      map((result) => result.matches),
      shareReplay()
    );

  doLogout() {
    throw new Error('Method not implemented.');
  }

  abrirDialogoNuevaLista() {
    const dialog = this.dialog.open(NuevaListaComponent);
    dialog.afterClosed().subscribe({
      next: async (nombreLista: string) => {
        if (nombreLista && nombreLista.length > 0) {
          const listaCompra: ListaCompra = {
            nombre: nombreLista,
            productos: [],
          };
          await this.listasCompraService.createListaCompra(listaCompra);
        }
      },
    });
  }
}
