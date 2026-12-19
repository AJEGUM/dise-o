import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu, Moon, Plus, Search, Sun } from 'lucide';
import { RouteState } from '../core/route-state';
import { SettingsService } from '../core/settings.service';
import { ToastService } from '../core/toast.service';
import { UiService } from '../core/ui.service';
import { CommandPalette } from '../shared/command-palette';
import { Icon } from '../shared/icon';
import { ProjectPanel } from '../shared/project-panel';
import { Sidebar } from './sidebar';

/** Marco del espacio de trabajo (/app): barra lateral, barra superior y paneles. */
@Component({
  selector: 'app-workspace',
  imports: [RouterOutlet, Sidebar, Icon, CommandPalette, ProjectPanel],
  templateUrl: './workspace.html',
  host: {
    '(document:keydown)': 'onKey($event)',
  },
})
export class Workspace {
  protected readonly settings = inject(SettingsService);
  protected readonly ui = inject(UiService);
  protected readonly route = inject(RouteState);
  private readonly toast = inject(ToastService);
  protected readonly icons = { Menu, Search, Sun, Moon, Plus };

  protected onKey(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      this.ui.paletteOpen.update((v) => !v);
    }
  }

  protected newProject() {
    this.toast.show('Proyecto en borrador', { description: 'En esta demo los proyectos nuevos no se guardan.' });
  }
}
