import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { AppShellComponent } from '../../shared/layout/app-shell/app-shell';
import { Api } from '../../shared/data/api';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, AppShellComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  resumen: any = null;
  materiales: any[] = [];
  movimientos: any[] = [];
  embarques: any[] = [];

  cargando = true;
  error = '';

  constructor(private api: Api) {}

  ngOnInit(): void {
    this.cargarDashboard();
  }

  cargarDashboard(): void {
    this.cargando = true;
    this.error = '';

    this.api.obtenerDashboard().subscribe({
      next: (data) => {
        this.resumen = data;
      },
      error: (err) => {
        console.error(err);
        this.error = 'No se pudo cargar el resumen general';
      }
    });

    this.api.obtenerMateriales().subscribe({
      next: (data) => {
        this.materiales = data;
      },
      error: (err) => console.error(err)
    });

    this.api.obtenerMovimientos().subscribe({
      next: (data) => {
        this.movimientos = data;
      },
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

  get materialesBajoStock(): any[] {
    return this.materiales.filter(m => m.stock_actual <= m.stock_minimo);
  }

  get embarquesPendientes(): number {
    return this.embarques.filter(e => e.estado_embarque === 'PENDIENTE').length;
  }

  get embarquesEntregados(): number {
    return this.embarques.filter(e => e.estado_embarque === 'ENTREGADO').length;
  }

  get embarquesEnviados(): number {
    return this.embarques.filter(e => e.estado_embarque === 'ENVIADO').length;
  }

  get movimientosRecientes(): any[] {
    return this.movimientos.slice(0, 5);
  }

  get movimientosDelDia(): number {
    return this.movimientos.length;
  }

  get cumplimientoLogistico(): number {
    const total = this.embarques.length;

    if (total === 0) return 0;

    return Math.round((this.embarquesEntregados / total) * 100);
  }

  get porcentajeInventario(): number {
    if (this.materiales.length === 0) return 0;

    const disponibles = this.materiales.filter(m => m.stock_actual > m.stock_minimo).length;

    return Math.round((disponibles / this.materiales.length) * 100);
  }

  get porcentajeAlertas(): number {
    if (this.materiales.length === 0) return 0;

    return Math.round((this.materialesBajoStock.length / this.materiales.length) * 100);
  }

  getBarHeight(valor: number, maximo: number): string {
    if (maximo === 0) return '10%';

    const porcentaje = Math.max(12, Math.round((valor / maximo) * 100));

    return `${porcentaje}%`;
  }
}