import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Api } from '../../shared/data/api';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = 'admin@correo.com';
  password = '123456';
  showPassword = false;

  cargando = false;
  error = '';

  usuario: any = null;

  constructor(
    private router: Router,
    private api: Api
  ) {}

  enterSystem(): void {
    this.error = '';

    if (!this.email || !this.password) {
      this.error = 'Ingresa correo y contraseña.';
      return;
    }

    this.cargando = true;

    this.api.login(this.email, this.password).subscribe({
      next: (respuesta) => {
        this.cargando = false;

        this.usuario = respuesta.usuario;

        localStorage.setItem('usuario', JSON.stringify(respuesta.usuario));

        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error(err);
        this.cargando = false;
        this.error = 'Correo o contraseña incorrectos.';
      }
    });
  }
}