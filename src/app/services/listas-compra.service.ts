import { Injectable } from '@angular/core';
import { addDoc, collection, collectionData, CollectionReference, deleteDoc, doc, docData, DocumentData, Firestore, orderBy, query, setDoc, updateDoc } from '@angular/fire/firestore';
import { ListaCompra } from '../models/lista-compra';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root',
})
export class ListasCompraService {
  listaCompraRef: CollectionReference = collection(this.firestore, '/listasCompra');

  constructor(private firestore: Firestore) {
    const listaCompraRef2: CollectionReference = collection(this.firestore, '/listasCompra');
  }

  createListaCompra(listaCompra: ListaCompra): Promise<DocumentData> {
    return addDoc(this.listaCompraRef, listaCompra);
  }

  getListasCompra(): Observable<ListaCompra[]> {
    return collectionData(this.listaCompraRef, {idField: 'id'}) as Observable<ListaCompra[]>
  }

  getListaCompra(id: string): Observable<ListaCompra> {
    const listaCompra = doc(this.firestore, `/listasCompra/${id}`);
    return docData(listaCompra, { idField: 'id' }) as Observable<ListaCompra>;
  }

  updateListaCompra(listaCompra: ListaCompra): Promise<void> {
    const listaCompraRef = doc(
      this.firestore,
      `/listasCompra/${listaCompra.id}`
    );
    return setDoc(listaCompraRef, listaCompra);
  }

  deleteListaCompra(id: string): Promise<void> {
    const listaCompraRef = doc(this.firestore, `/listasCompra/${id}`);
    return deleteDoc(listaCompraRef);
  }

  getProductosFromListaCompra(idLista: string): Observable<Producto[]> {
    const productosRef = collection(
      this.firestore,
      `/listasCompra/${idLista}/productos`
    );
    const consulta = query(productosRef, orderBy('nombre'));
    return collectionData(consulta, { idField: 'id' }) as Observable<
      Producto[]
    >;
  }

  addProductoToListaCompra(
    idLista: string,
    producto: Producto
  ): Promise<DocumentData> {
    const productosRef = collection(
      this.firestore,
      `/listasCompra/${idLista}/productos`
    );
    return addDoc(productosRef, producto);
  }

  updateProductoFromListaCompra(
    idLista: string,
    idProducto: string,
    producto: Producto
  ): Promise<void> {
    const productosRef = doc(
      this.firestore,
      `/listasCompra/${idLista}/productos/${idProducto}`
    );
    return setDoc(productosRef, producto);
  }

  deleteProductoFromListaCompra(
    idLista: string,
    idProducto: string
  ): Promise<void> {
    const productosRef = doc(
      this.firestore,
      `/listasCompra/${idLista}/productos/${idProducto}`
    );
    return deleteDoc(productosRef);
  }
}
