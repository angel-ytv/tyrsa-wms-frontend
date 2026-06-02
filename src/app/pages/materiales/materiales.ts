import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AppShellComponent } from '../../shared/layout/app-shell/app-shell';
import { Api } from '../../shared/data/api';

@Component({
  selector: 'app-materiales',
  standalone: true,
  imports: [CommonModule, FormsModule, AppShellComponent],
  templateUrl: './materiales.html',
  styleUrl: './materiales.css'
})
export class MaterialesComponent implements OnInit {

  materiales: any[] = [];
  materialesFiltrados: any[] = [];
  categorias: any[] = [];
  proveedores: any[] = [];

  busqueda = '';
  cargando = true;
  error = '';
  mensaje = '';

  mostrarFormulario = false;
  editando = false;
  materialEditandoId: number | null = null;

  usuarioRol = '';

  materialForm: any = {
    codigo_material: '',
    nombre_material: '',
    descripcion: '',
    id_categoria: '',
    id_proveedor: '',
    unidad_medida: 'Piezas',
    stock_actual: 0,
    stock_minimo: 0,
    ubicacion: '',
    estado: 'ACTIVO'
  };

  constructor(private api: Api) {}

  ngOnInit(): void {
    this.cargarRolUsuario();
    this.cargarMateriales();
    this.cargarCategorias();
    this.cargarProveedores();
  }

  cargarRolUsuario(): void {
    const usuarioGuardado = localStorage.getItem('usuario');

    if (usuarioGuardado) {
      const usuario = JSON.parse(usuarioGuardado);
      this.usuarioRol = usuario.nombre_rol || '';
    }
  }

  puedeGestionarMateriales(): boolean {
    return this.usuarioRol === 'Administrador' || this.usuarioRol === 'Capturista';
  }

  get materialesBajoStock(): number {
    return this.materiales.filter(m => m.stock_actual <= m.stock_minimo).length;
  }

  get materialesDisponibles(): number {
    return this.materiales.filter(m => m.stock_actual > m.stock_minimo).length;
  }

  cargarMateriales(): void {
    this.cargando = true;

    this.api.obtenerMateriales().subscribe({
      next: (data) => {
        this.materiales = data;
        this.materialesFiltrados = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'No se pudieron cargar los materiales';
        this.cargando = false;
      }
    });
  }

  cargarCategorias(): void {
    this.api.obtenerCategorias().subscribe({
      next: (data) => this.categorias = data,
      error: (err) => console.error(err)
    });
  }

  cargarProveedores(): void {
    this.api.obtenerProveedores().subscribe({
      next: (data) => this.proveedores = data,
      error: (err) => console.error(err)
    });
  }

  filtrarMateriales(): void {
    const texto = this.busqueda.toLowerCase().trim();

    this.materialesFiltrados = this.materiales.filter(material =>
      material.codigo_material?.toLowerCase().includes(texto) ||
      material.nombre_material?.toLowerCase().includes(texto) ||
      material.nombre_categoria?.toLowerCase().includes(texto) ||
      material.nombre_proveedor?.toLowerCase().includes(texto) ||
      material.ubicacion?.toLowerCase().includes(texto)
    );
  }

  abrirFormulario(): void {
    if (!this.puedeGestionarMateriales()) {
      this.mensaje = 'Tu rol solo permite consultar materiales.';
      return;
    }

    this.mostrarFormulario = true;
    this.editando = false;
    this.materialEditandoId = null;
    this.mensaje = '';

    this.materialForm = {
      codigo_material: '',
      nombre_material: '',
      descripcion: '',
      id_categoria: '',
      id_proveedor: '',
      unidad_medida: 'Piezas',
      stock_actual: 0,
      stock_minimo: 0,
      ubicacion: '',
      estado: 'ACTIVO'
    };
  }

  cerrarFormulario(): void {
    this.mostrarFormulario = false;
    this.editando = false;
    this.materialEditandoId = null;
  }

  guardarMaterial(): void {
    if (!this.puedeGestionarMateriales()) {
      this.mensaje = 'No tienes permiso para guardar materiales.';
      return;
    }

    this.mensaje = '';

    if (!this.materialForm.codigo_material || !this.materialForm.nombre_material || !this.materialForm.unidad_medida) {
      this.mensaje = 'Código, nombre y unidad de medida son obligatorios.';
      return;
    }

    if (this.editando && this.materialEditandoId !== null) {
      this.api.actualizarMaterial(this.materialEditandoId, this.materialForm).subscribe({
        next: () => {
          this.mensaje = 'Material actualizado correctamente.';
          this.cargarMateriales();
          this.cerrarFormulario();
        },
        error: (err) => {
          console.error(err);
          this.mensaje = 'No se pudo actualizar el material.';
        }
      });
    } else {
      this.api.crearMaterial(this.materialForm).subscribe({
        next: () => {
          this.mensaje = 'Material registrado correctamente.';
          this.cargarMateriales();
          this.cerrarFormulario();
        },
        error: (err) => {
          console.error(err);
          this.mensaje = 'No se pudo registrar el material.';
        }
      });
    }
  }

  editarMaterial(material: any): void {
    if (!this.puedeGestionarMateriales()) {
      this.mensaje = 'Tu rol no permite editar materiales.';
      return;
    }

    this.mostrarFormulario = true;
    this.editando = true;
    this.materialEditandoId = material.id_material;
    this.mensaje = '';

    this.materialForm = {
      codigo_material: material.codigo_material,
      nombre_material: material.nombre_material,
      descripcion: material.descripcion,
      id_categoria: material.id_categoria,
      id_proveedor: material.id_proveedor,
      unidad_medida: material.unidad_medida,
      stock_actual: material.stock_actual,
      stock_minimo: material.stock_minimo,
      ubicacion: material.ubicacion,
      estado: material.estado || 'ACTIVO'
    };
  }

  eliminarMaterial(id: number): void {
    if (!this.puedeGestionarMateriales()) {
      this.mensaje = 'Tu rol no permite desactivar materiales.';
      return;
    }

    const confirmar = confirm('¿Deseas desactivar este material?');

    if (!confirmar) return;

    this.api.eliminarMaterial(id).subscribe({
      next: () => {
        this.cargarMateriales();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  obtenerEstadoStock(material: any): string {
    return material.stock_actual <= material.stock_minimo
      ? 'Bajo stock'
      : 'Disponible';
  }
}