import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { provideRouter } from '@angular/router';
import { LoginComponent } from './app/pages/login/login';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([
      { path: 'login', component: LoginComponent },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      // Aquí luego agregas ProductsComponent, CartComponent, etc.
    ])
  ]
}).catch(err => console.error(err));

