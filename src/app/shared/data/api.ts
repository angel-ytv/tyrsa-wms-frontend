import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Api {

  private apiUrl = 'https://tyrsa-wms-backend.onrender.com/api';

  constructor(private http: HttpClient) {}

  // =========================
  // LOGIN
  // =========================
  login(correo: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, {
      correo,
      password
    });
  }

  // =========================
  // DASHBOARD
  // =========================
  obtenerDashboard(): Observable<any> {
    return this.http.get(`${this.apiUrl}/dashboard`);
  }

  // =========================
  // MATERIALES
  // =========================
  obtenerMateriales(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/materiales`);
  }

  crearMaterial(material: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/materiales`, material);
  }

  actualizarMaterial(id: number, material: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/materiales/${id}`, material);
  }

  eliminarMaterial(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/materiales/${id}`);
  }

  // =========================
  // CATEGORÍAS Y PROVEEDORES
  // =========================
  obtenerCategorias(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/categorias`);
  }

  obtenerProveedores(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/proveedores`);
  }

  // =========================
  // MOVIMIENTOS
  // =========================
  obtenerMovimientos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/movimientos`);
  }

  crearMovimiento(movimiento: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/movimientos`, movimiento);
  }

  // =========================
  // PIEZAS
  // =========================
  obtenerPiezas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/piezas`);
  }

  // =========================
  // TROQUELES
  // =========================
  obtenerTroqueles(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/troqueles`);
  }

  // =========================
  // PRODUCCIÓN
  // =========================
  obtenerProduccion(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/produccion`);
  }

  // =========================
  // EMBARQUES
  // =========================
  obtenerEmbarques(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/embarques`);
  }

  // =========================
  // CLIENTES
  // =========================
  obtenerClientes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/clientes`);
  }

  // =========================
  // TRANSPORTISTAS
  // =========================
  obtenerTransportistas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/transportistas`);
  }

  actualizarEstadoEmbarque(id: number, estado_embarque: string): Observable<any> {
  return this.http.put(`${this.apiUrl}/embarques/${id}/estado`, {
    estado_embarque
  });
}

}

