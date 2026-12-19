import { Component, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import { FormField, FormRoot, email, form, required } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { CircleAlert, Eye, EyeOff } from 'lucide';
import { AuthService, apiErrorMessage } from '../../core/auth.service';
import { ToastService } from '../../core/toast.service';
import { Icon } from '../../shared/icon';
import { fieldError } from './field-error';
import { SocialAuth } from './social-auth';

interface Login {
  email: string;
  password: string;
  remember: boolean;
}

@Component({
  selector: 'app-entrar',
  imports: [RouterLink, FormRoot, FormField, Icon, SocialAuth],
  templateUrl: './entrar.html',
  styleUrl: './auth-form.css',
})
export class Entrar {
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  private readonly auth = inject(AuthService);

  /** Página a la que volver después de entrar (?volver=/app/proyectos). */
  readonly volver = input<string>();

  protected readonly icons = { Eye, EyeOff, CircleAlert };
  protected readonly err = fieldError;
  protected readonly showPw = signal(false);
  /** Error devuelto por el servidor (credenciales, conexión…). */
  protected readonly serverError = signal<string | null>(null);

  private readonly emailInput = viewChild.required<ElementRef<HTMLInputElement>>('emailInput');
  private readonly pwInput = viewChild.required<ElementRef<HTMLInputElement>>('pwInput');

  protected readonly model = signal<Login>({ email: '', password: '', remember: true });
  protected readonly f = form(
    this.model,
    (p) => {
      required(p.email, { message: 'Escribe tu correo.' });
      email(p.email, { message: 'Revisa el correo: debe verse como nombre@dominio.com.' });
      required(p.password, { message: 'Escribe tu contraseña.' });
    },
    {
      submission: {
        action: async () => {
          this.serverError.set(null);
          const { email, password, remember } = this.model();
          try {
            const usuario = await this.auth.login(email.trim(), password, remember);
            await this.router.navigateByUrl(this.destination());
            this.toast.show(`Hola de nuevo, ${usuario.nombre.split(' ')[0]}`, { description: 'Sesión iniciada.' });
          } catch (e) {
            this.serverError.set(apiErrorMessage(e));
          }
          return undefined;
        },
        onInvalid: () => this.focusFirstInvalid(),
      },
    },
  );

  protected forgot() {
    this.toast.show('Recuperar contraseña', { description: 'Todavía no enviamos correos de recuperación.' });
  }

  /** Solo se vuelve a rutas internas de la app, nunca a una URL externa. */
  private destination() {
    const v = this.volver();
    return v && v.startsWith('/app') ? v : '/app';
  }

  /** Lleva el foco al primer campo con error para que se anuncie y se pueda corregir. */
  private focusFirstInvalid() {
    if (this.f.email().invalid()) this.emailInput().nativeElement.focus();
    else if (this.f.password().invalid()) this.pwInput().nativeElement.focus();
  }
}
