import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AppShellComponent } from '../../shared/layout/app-shell/app-shell';
import { Api } from '../../shared/data/api';

@Component({
  selector: 'app-movimientos',
  standalone: true,
  imports: [CommonModule, FormsModule, AppShellComponent],
  templateUrl: './movimientos.html',
  styleUrl: './movimientos.css'
})
export class MovimientosComponent implements OnInit {

  movimientos: any[] = [];
  materiales: any[] = [];

  cargando = true;
  error = '';
  mensaje = '';

  mostrarFormulario = false;

  usuarioRol = '';

  movimientoForm: any = {
    tipo_movimiento: 'ENTRADA',
    id_material: '',
    cantidad: 0,
    costo_unitario: 0,
    observaciones: ''
  };

  constructor(private api: Api) {}

  ngOnInit(): void {
    this.cargarRolUsuario();
    this.cargarMovimientos();
    this.cargarMateriales();
  }

  cargarRolUsuario(): void {
    const usuarioGuardado = localStorage.getItem('usuario');

    if (usuarioGuardado) {
      const usuario = JSON.parse(usuarioGuardado);
      this.usuarioRol = usuario.nombre_rol || '';
    }
  }

  puedeRegistrarMovimientos(): boolean {
    return this.usuarioRol === 'Administrador' || this.usuarioRol === 'Capturista';
  }

  cargarMovimientos(): void {
    this.cargando = true;

    this.api.obtenerMovimientos().subscribe({
      next: (data: any[]) => {
        this.movimientos = data;
        this.cargando = false;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'No se pudieron cargar los movimientos.';
        this.cargando = false;
      }
    });
  }

  cargarMateriales(): void {
    this.api.obtenerMateriales().subscribe({
      next: (data: any[]) => {
        this.materiales = data;
      },
      error: (err: any) => {
        console.error(err);
      }
    });
  }

  abrirFormulario(): void {
    if (!this.puedeRegistrarMovimientos()) {
      this.mensaje = 'Tu rol solo permite consultar movimientos.';
      return;
    }

    this.mostrarFormulario = true;
    this.mensaje = '';

    this.movimientoForm = {
      tipo_movimiento: 'ENTRADA',
      id_material: '',
      cantidad: 0,
      costo_unitario: 0,
      observaciones: ''
    };
  }

  cerrarFormulario(): void {
    this.mostrarFormulario = false;
  }

  guardarMovimiento(): void {
    if (!this.puedeRegistrarMovimientos()) {
      this.mensaje = 'No tienes permiso para registrar movimientos.';
      return;
    }

    this.mensaje = '';

    if (!this.movimientoForm.id_material || this.movimientoForm.cantidad <= 0) {
      this.mensaje = 'Selecciona un material y escribe una cantidad válida.';
      return;
    }

    this.api.crearMovimiento(this.movimientoForm).subscribe({
      next: () => {
        this.mensaje = 'Movimiento registrado correctamente.';
        this.cargarMovimientos();
        this.cargarMateriales();
        this.cerrarFormulario();
      },
      error: (err: any) => {
        console.error(err);
        this.mensaje = err.error?.mensaje || 'No se pudo registrar el movimiento.';
      }
    });
  }

  get entradas(): number {
    return this.movimientos.filter(m => m.tipo_movimiento === 'ENTRADA').length;
  }

  get salidas(): number {
    return this.movimientos.filter(m => m.tipo_movimiento === 'SALIDA').length;
  }

  get ajustes(): number {
    return this.movimientos.filter(
      m => m.tipo_movimiento === 'AJUSTE_ENTRADA' || m.tipo_movimiento === 'AJUSTE_SALIDA'
    ).length;
  }

  getTipoClass(tipo: string): string {
    return `tipo-pill ${tipo?.toLowerCase()}`;
  }
}