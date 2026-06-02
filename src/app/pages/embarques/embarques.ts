import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AppShellComponent } from '../../shared/layout/app-shell/app-shell';
import { Api } from '../../shared/data/api';

@Component({
  selector: 'app-embarques',
  standalone: true,
  imports: [CommonModule, FormsModule, AppShellComponent],
  templateUrl: './embarques.html',
  styleUrl: './embarques.css'
})
export class EmbarquesComponent implements OnInit {

  embarques: any[] = [];
  cargando = true;
  error = '';
  mensaje = '';

  usuarioRol = '';

  estados = [
    'PENDIENTE',
    'ENVIADO',
    'ENTREGADO',
    'CANCELADO'
  ];

  constructor(private api: Api) {}

  ngOnInit(): void {
    this.cargarRolUsuario();
    this.cargarEmbarques();
  }

  cargarRolUsuario(): void {
    const usuarioGuardado = localStorage.getItem('usuario');

    if (usuarioGuardado) {
      const usuario = JSON.parse(usuarioGuardado);
      this.usuarioRol = usuario.nombre_rol || '';
    }
  }

  puedeGestionarEmbarques(): boolean {
    return this.usuarioRol === 'Administrador';
  }

  cargarEmbarques(): void {
    this.cargando = true;

    this.api.obtenerEmbarques().subscribe({
      next: (data: any[]) => {
        this.embarques = data;
        this.cargando = false;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'No se pudieron cargar los embarques';
        this.cargando = false;
      }
    });
  }

  actualizarEstado(item: any): void {
    if (!this.puedeGestionarEmbarques()) {
      this.mensaje = 'Tu rol solo permite consultar el estado de los embarques.';
      return;
    }

    this.api.actualizarEstadoEmbarque(item.id_embarque, item.estado_embarque).subscribe({
      next: () => {
        this.mensaje = `Estado de ${item.folio_embarque} actualizado correctamente.`;
        this.cargarEmbarques();
      },
      error: (err: any) => {
        console.error(err);
        this.mensaje = 'No se pudo actualizar el estado del embarque.';
      }
    });
  }

  get embarquesEnviados(): number {
    return this.embarques.filter(e => e.estado_embarque === 'ENVIADO').length;
  }

  get embarquesEntregados(): number {
    return this.embarques.filter(e => e.estado_embarque === 'ENTREGADO').length;
  }

  get embarquesPendientes(): number {
    return this.embarques.filter(e => e.estado_embarque === 'PENDIENTE').length;
  }

  get embarquesCancelados(): number {
    return this.embarques.filter(e => e.estado_embarque === 'CANCELADO').length;
  }

  getStatusClass(status: string): string {
    return `status-pill ${status?.toLowerCase() || 'pendiente'}`;
  }
}