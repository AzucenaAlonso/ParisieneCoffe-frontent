import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // <-- importa esto
import { AuthService } from '../../services/auth/auth.service';
import { AuthResponse } from '../../models/auth';
import { CommonModule } from '@angular/common'; 
  
@Component({
  selector: 'app-login',
  standalone: true, // <-- muy importante en standalone
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {
  email = '';
  password = '';
  message = '';

  constructor(private authService: AuthService) {}

  login() {
    this.authService.login({ email: this.email, password: this.password })
      .subscribe({
        next: (res: AuthResponse) => {
          console.log('✅ Login correcto:', res);
          this.message = 'Login correcto';
          localStorage.setItem('token', res.token);
        },
        error: (err: any) => {
          console.error('❌ Error en login:', err);
          this.message = err.error.message || 'Error al iniciar sesión';
        }
      });
  } 
}
