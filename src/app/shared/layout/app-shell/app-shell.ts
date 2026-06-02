import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.css'
})
export class AppShellComponent {

  @Input() title = 'TYRSA WMS';
  @Input() subtitle = 'Sistema de gestión de inventario, producción y embarques.';
  @Input() actionLabel = 'Nueva acción';
  @Input() actionAccent = false;
  @Input() showAction = true;

  @Output() actionClick = new EventEmitter<void>();

  sidebarOpen = true;

  usuarioNombre = 'Invitado';
  usuarioRol = 'Sin sesión';

 menuItems = [
  { label: 'Dashboard', route: '/dashboard', icon: '⌂' },
  { label: 'Materiales', route: '/materiales', icon: '▦' },
  { label: 'Movimientos', route: '/movimientos', icon: '⇄' },
  { label: 'Embarques', route: '/embarques', icon: '▸' },
  { label: 'Reportes', route: '/reportes', icon: '◷' },
  { label: 'Perfil', route: '/perfil', icon: '◉' }
];

  constructor() {
    this.cargarUsuario();
  }

  cargarUsuario(): void {

    const usuarioGuardado = localStorage.getItem('usuario');

    if (usuarioGuardado) {

      try {

        const usuario = JSON.parse(usuarioGuardado);

        this.usuarioNombre =
          usuario.nombre_usuario ||
          usuario.nombre ||
          'Usuario';

        this.usuarioRol =
          usuario.nombre_rol ||
          usuario.rol ||
          'Usuario';

      } catch (error) {
        console.error(error);
      }
    }
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  ejecutarAccion(): void {
    this.actionClick.emit();
  }

  get inicialUsuario(): string {
    return this.usuarioNombre.charAt(0).toUpperCase();
  }
}