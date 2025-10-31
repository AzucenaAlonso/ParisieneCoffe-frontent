import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from '../auth/auth.service';
import { Product } from '../../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient, private authService: AuthService) {}

  // Obtener todos los productos
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  // Obtener productos por categoría
  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}?category=${category}`);
  }

  // Crear un producto (admin)
  createProduct(productData: Product): Observable<Product> {
    const headers = this.authService.getAuthHeaders();
    return this.http.post<Product>(this.apiUrl, productData, { headers });
  }

  // Actualizar un producto (admin)
  updateProduct(id: string, productData: Product): Observable<Product> {
    const headers = this.authService.getAuthHeaders();
    return this.http.put<Product>(`${this.apiUrl}/${id}`, productData, { headers });
  }

  // Eliminar un producto (admin)
  deleteProduct(id: string): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http.delete(`${this.apiUrl}/${id}`, { headers });
  }
}
