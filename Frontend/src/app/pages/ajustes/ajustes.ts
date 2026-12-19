import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { Check } from 'lucide';
import { ACCENTS, Density, Motion, SettingsService, ThemeMode } from '../../core/settings.service';
import { ToastService } from '../../core/toast.service';
import { Icon } from '../../shared/icon';
import { Segmented } from '../../shared/segmented';
import { Switch } from '../../shared/switch';

@Component({
  selector: 'app-ajustes',
  imports: [Icon, Segmented, Switch],
  templateUrl: './ajustes.html',
  styleUrl: './ajustes.css',
})
export class Ajustes {
  protected readonly s = inject(SettingsService);
  private readonly toast = inject(ToastService);
  protected readonly Check = Check;
  protected readonly accents = ACCENTS;

  protected readonly themes: { value: ThemeMode; label: string }[] = [
    { value: 'light', label: 'Claro' },
    { value: 'dark', label: 'Oscuro' },
    { value: 'system', label: 'Sistema' },
  ];
  protected readonly densities = [
    { value: 'comfortable' as Density, label: 'Cómoda' },
    { value: 'compact' as Density, label: 'Compacta' },
  ];
  protected readonly motions = [
    { value: 'full' as Motion, label: 'Completo' },
    { value: 'reduced' as Motion, label: 'Reducido' },
  ];

  /* Formulario de perfil: borrador local hasta guardar */
  protected readonly name = linkedSignal(() => this.s.name());
  protected readonly email = linkedSignal(() => this.s.email());
  protected readonly role = linkedSignal(() => this.s.role());
  protected readonly dirty = computed(
    () => this.name() !== this.s.name() || this.email() !== this.s.email() || this.role() !== this.s.role(),
  );
  protected readonly emailOk = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email()));

  protected readonly notif = {
    comments: signal(true),
    deadlines: signal(true),
    weekly: signal(false),
  };

  protected saveProfile(e: Event) {
    e.preventDefault();
    if (!this.dirty() || !this.emailOk() || !this.name().trim()) return;
    this.s.name.set(this.name().trim());
    this.s.email.set(this.email().trim());
    this.s.role.set(this.role().trim());
    this.toast.show('Perfil actualizado', { description: 'Tu nombre ya aparece en la barra lateral.' });
  }

  protected setAccent(id: string) {
    this.s.accentId.set(id);
  }
}
