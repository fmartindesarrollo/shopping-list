import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes), provideAnimationsAsync(), provideFirebaseApp(() => initializeApp({"projectId":"shoppinglist-c34a0","appId":"1:87747753763:web:1320ec9c176703ba9fbe96","storageBucket":"shoppinglist-c34a0.firebasestorage.app","apiKey":"AIzaSyDXhnIEIO1axVWbUSHsz-GLzrm7jucZxOI","authDomain":"shoppinglist-c34a0.firebaseapp.com","messagingSenderId":"87747753763"})), provideAuth(() => getAuth()), provideFirestore(() => getFirestore())]
};
