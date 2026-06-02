import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';

import { AppShellComponent } from '../../shared/layout/app-shell/app-shell';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, AppShellComponent],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class PerfilComponent implements OnInit {

  usuario: any = null;

  ngOnInit(): void {

    const usuarioGuardado = localStorage.getItem('usuario');

    if (usuarioGuardado) {
      this.usuario = JSON.parse(usuarioGuardado);
    }
  }

  get inicial(): string {
    return this.usuario?.nombre_completo?.charAt(0)?.toUpperCase() || 'U';
  }

  cerrarSesion(): void {
    localStorage.removeItem('usuario');
    window.location.href = '/login';
  }
}