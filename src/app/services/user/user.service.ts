import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from '../auth/auth.service';
import { User } from '../../models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient, private authService: AuthService) {}

  // Obtener todos los usuarios (admin)
  getAllUsers(): Observable<User[]> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<User[]>(this.apiUrl, { headers });
  }

  // Obtener usuario por ID
  getUserById(id: string): Observable<User> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<User>(`${this.apiUrl}/${id}`, { headers });
  }

  // Actualizar usuario (admin)
  updateUser(id: string, userData: User): Observable<User> {
    const headers = this.authService.getAuthHeaders();
    return this.http.put<User>(`${this.apiUrl}/${id}`, userData, { headers });
  }

  // Eliminar usuario (admin)
  deleteUser(id: string): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http.delete(`${this.apiUrl}/${id}`, { headers });
  }
}
