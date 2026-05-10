import { Routes } from '@angular/router';
import { ProductosComponent } from './components/productos/productos.component';

export const routes: Routes = [
    //{path: '', component: ProductosComponent},
    {path: 'lista-compra', redirectTo: '/', pathMatch: 'full'},
    {path: 'lista-compra/:id', component: ProductosComponent}    
];
