import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

import { AppShellComponent } from '../../shared/layout/app-shell/app-shell';
import { Api } from '../../shared/data/api';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule, AppShellComponent],
  templateUrl: './reportes.html',
  styleUrl: './reportes.css'
})
export class ReportesComponent implements OnInit {

  usuarioRol = '';

  dashboard: any = null;
  materiales: any[] = [];
  movimientos: any[] = [];
  embarques: any[] = [];

  cargando = true;
  mensaje = '';

  constructor(private api: Api) {}

  ngOnInit(): void {
    this.cargarRolUsuario();
    this.cargarDatos();
  }

  cargarRolUsuario(): void {
    const usuarioGuardado = localStorage.getItem('usuario');

    if (usuarioGuardado) {
      const usuario = JSON.parse(usuarioGuardado);
      this.usuarioRol = usuario.nombre_rol || '';
    }
  }

  puedeImprimirReportes(): boolean {
    return this.usuarioRol === 'Administrador' || this.usuarioRol === 'Consultor';
  }

  cargarDatos(): void {
    this.cargando = true;

    this.api.obtenerDashboard().subscribe({
      next: (data) => this.dashboard = data,
      error: (err) => console.error(err)
    });

    this.api.obtenerMateriales().subscribe({
      next: (data) => this.materiales = data,
      error: (err) => console.error(err)
    });

    this.api.obtenerMovimientos().subscribe({
      next: (data) => this.movimientos = data,
      error: (err) => console.error(err)
    });

    this.api.obtenerEmbarques().subscribe({
      next: (data) => {
        this.embarques = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error(err);
        this.cargando = false;
      }
    });
  }

  imprimirReporte(tipo: string): void {
    if (!this.puedeImprimirReportes()) {
      this.mensaje = 'Tu rol solo permite consultar reportes, no imprimirlos.';
      return;
    }

    this.mensaje = `Preparando impresión del reporte de ${tipo}.`;
    window.print();
  }

  get materialesBajoStock(): number {
    return this.materiales.filter(m => m.stock_actual <= m.stock_minimo).length;
  }

  get entradas(): number {
    return this.movimientos.filter(m => m.tipo_movimiento === 'ENTRADA').length;
  }

  get salidas(): number {
    return this.movimientos.filter(m => m.tipo_movimiento === 'SALIDA').length;
  }

  get embarquesPendientes(): number {
    return this.embarques.filter(e => e.estado_embarque === 'PENDIENTE').length;
  }

  get embarquesEntregados(): number {
    return this.embarques.filter(e => e.estado_embarque === 'ENTREGADO').length;
  }
}