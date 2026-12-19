import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { FormField, FormRoot, email, form, maxLength, minLength, required, validate } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { CircleAlert, Eye, EyeOff } from 'lucide';
import { AuthService, apiErrorMessage } from '../../core/auth.service';
import { ToastService } from '../../core/toast.service';
import { Icon } from '../../shared/icon';
import { fieldError } from './field-error';
import { SocialAuth } from './social-auth';

interface SignUp {
  name: string;
  email: string;
  password: string;
  terms: boolean;
}

const LEVELS = [
  { label: 'Muy corta', color: '#c23a1c' },
  { label: 'Débil', color: '#c23a1c' },
  { label: 'Aceptable', color: '#b97d12' },
  { label: 'Buena', color: '#2f7d5b' },
  { label: 'Fuerte', color: '#2f7d5b' },
];

@Component({
  selector: 'app-registro',
  imports: [RouterLink, FormRoot, FormField, Icon, SocialAuth],
  templateUrl: './registro.html',
  styleUrl: './auth-form.css',
})
export class Registro {
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  private readonly auth = inject(AuthService);

  protected readonly icons = { Eye, EyeOff, CircleAlert };
  protected readonly err = fieldError;
  protected readonly showPw = signal(false);
  /** Error devuelto por el servidor (correo repetido, conexión…). */
  protected readonly serverError = signal<string | null>(null);
  protected readonly segments = [0, 1, 2, 3];

  private readonly nameInput = viewChild.required<ElementRef<HTMLInputElement>>('nameInput');
  private readonly emailInput = viewChild.required<ElementRef<HTMLInputElement>>('emailInput');
  private readonly pwInput = viewChild.required<ElementRef<HTMLInputElement>>('pwInput');
  private readonly termsInput = viewChild.required<ElementRef<HTMLInputElement>>('termsInput');

  protected readonly model = signal<SignUp>({ name: '', email: '', password: '', terms: false });
  protected readonly f = form(
    this.model,
    (p) => {
      required(p.name, { message: 'Escribe tu nombre.' });
      required(p.email, { message: 'Escribe tu correo.' });
      email(p.email, { message: 'Revisa el correo: debe verse como nombre@dominio.com.' });
      required(p.password, { message: 'Crea una contraseña.' });
      minLength(p.password, 8, { message: 'Usa al menos 8 caracteres.' });
      maxLength(p.password, 72, { message: 'Usa como máximo 72 caracteres.' });
      maxLength(p.name, 120, { message: 'El nombre es muy largo (máximo 120 caracteres).' });
      validate(p.terms, ({ value }) =>
        value() ? undefined : { kind: 'terms', message: 'Acepta los términos para crear la cuenta.' },
      );
    },
    {
      submission: {
        action: async () => {
          this.serverError.set(null);
          const { name, email, password } = this.model();
          try {
            const usuario = await this.auth.register(name.trim(), email.trim(), password);
            await this.router.navigateByUrl('/app');
            this.toast.show(`Te damos la bienvenida, ${usuario.nombre.split(' ')[0]}`, { description: 'Tu cuenta quedó creada.' });
          } catch (e) {
            this.serverError.set(apiErrorMessage(e));
          }
          return undefined;
        },
        onInvalid: () => this.focusFirstInvalid(),
      },
    },
  );

  /** Puntaje de 0 a 4 según largo y variedad de caracteres. */
  protected readonly strength = computed(() => {
    const v = this.model().password;
    if (v.length < 8) return v.length === 0 ? -1 : 0;
    let s = 1;
    if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
    if (/\d/.test(v)) s++;
    if (/[^A-Za-z0-9]/.test(v) || v.length >= 14) s++;
    return Math.min(s, 4);
  });
  protected readonly level = computed(() => LEVELS[Math.max(this.strength(), 0)]);

  private focusFirstInvalid() {
    const order = [
      [this.f.name, this.nameInput],
      [this.f.email, this.emailInput],
      [this.f.password, this.pwInput],
      [this.f.terms, this.termsInput],
    ] as const;
    for (const [field, input] of order) {
      if (field().invalid()) {
        input().nativeElement.focus();
        return;
      }
    }
  }
}
