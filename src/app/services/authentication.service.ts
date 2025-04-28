import { Injectable } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, User, UserCredential } from '@angular/fire/auth';

@Injectable({
  providedIn: 'root'
})

/**
 * Servicio que se encarga del registro y la autenticación de usuario en la aplicación
 * a través de Firebase con correo electrónico y contraseña.
 */
export class AuthenticationService {

  constructor(private authFirebase: Auth) { }

  /**
   * Método que permite registrar un nuevo usuario en la aplicación a partir del correo electrónico 
   * y la contraseña.

   * @param email Correo electrónico del usuario
   * @param password Contraseña del usuario
   * @returns Promesa con las credenciales del usuario que se ha creado
   */
  register(email: string, password: string): Promise<UserCredential> {
     return createUserWithEmailAndPassword(this.authFirebase, email, password);
  }

  /**
   * Método para la identificación de un usuario en la aplicación a partir del correo electrónico 
   * y la contraseña.

   * @param email Correo electrónico del usuario
   * @param password Contraseña del usuario
   * @returns Promesa con las credenciales del usuario que se ha autenticado
   */
  login(email: string, password: string): Promise<UserCredential> {
    return signInWithEmailAndPassword(this.authFirebase, email, password);  
  }

}
