import { FolderKanban, House, Palette, Settings, type IconNode } from 'lucide';

export interface NavItem {
  path: string;
  label: string;
  icon: IconNode;
  hint: string;
}

export const NAV: NavItem[] = [
  { path: '/app', label: 'Inicio', icon: House, hint: 'Resumen del estudio' },
  { path: '/app/proyectos', label: 'Proyectos', icon: FolderKanban, hint: 'Todos los proyectos' },
  { path: '/app/paletas', label: 'Paletas', icon: Palette, hint: 'Generador de color' },
  { path: '/app/ajustes', label: 'Ajustes', icon: Settings, hint: 'Tema, perfil y preferencias' },
];
