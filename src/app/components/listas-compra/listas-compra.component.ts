import { Component, OnInit } from '@angular/core';
import { MatListModule} from '@angular/material/list';
import { ListasCompraService } from '../../services/listas-compra.service';
import { Observable } from 'rxjs';
import { ListaCompra } from '../../models/lista-compra';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listas-compra',
  standalone: true,
  imports: [
    CommonModule,
    MatListModule],
  templateUrl: './listas-compra.component.html',
  styleUrl: './listas-compra.component.scss'
})
export class ListasCompraComponent implements OnInit {

  public listasCompra$!: Observable<ListaCompra[]>;

  constructor(private listasCompraService: ListasCompraService) { }

  ngOnInit(): void {
    this.listasCompra$ = this.listasCompraService.getListasCompra();
  }
}
