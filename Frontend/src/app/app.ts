import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SettingsService } from './core/settings.service';
import { Toaster } from './shared/toaster';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Toaster],
  template: `
    <router-outlet />
    <app-toaster />
  `,
})
export class App {
  // Se inyecta aquí para que el tema, el acento y el movimiento se apliquen en todas las rutas
  private readonly settings = inject(SettingsService);
}
