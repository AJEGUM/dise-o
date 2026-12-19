import { Injectable, signal } from '@angular/core';

/** Estado efímero de la interfaz (no se guarda). */
@Injectable({ providedIn: 'root' })
export class UiService {
  readonly mobileNavOpen = signal(false);
  readonly paletteOpen = signal(false);
  /** id del proyecto abierto en el panel lateral, o null */
  readonly openProjectId = signal<string | null>(null);
}
