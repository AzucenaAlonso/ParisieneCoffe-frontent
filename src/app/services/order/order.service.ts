import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Order } from '../../models/order';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = `${environment.apiUrl}/orders`;

  constructor(private http: HttpClient, private authService: AuthService) {}

  // Crear pedido (checkout)
  create(order: Order): Observable<Order> {
    const headers = this.authService.getAuthHeaders();
    return this.http.post<Order>(this.apiUrl, order, { headers });
  }

  // Obtener todos los pedidos (solo admin)
  getAll(): Observable<Order[]> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<Order[]>(this.apiUrl, { headers });
  }

  // Obtener pedidos por usuario
  getByUser(userId: string): Observable<Order[]> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<Order[]>(`${this.apiUrl}?userId=${userId}`, { headers });
  }

  // Obtener pedido por ID
  getById(id: string): Observable<Order> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<Order>(`${this.apiUrl}/${id}`, { headers });
  }

  // Eliminar pedido (solo admin)
  deleteOrder(id: string): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http.delete(`${this.apiUrl}/${id}`, { headers });
  }
}
