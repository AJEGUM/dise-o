/* Datos de ejemplo para la demo. Nada de esto es información real. */

export type Category = 'Branding' | 'Web' | 'Editorial' | 'Producto';
export type Status = 'En curso' | 'En revisión' | 'Entregado';

export interface Member {
  id: string;
  name: string;
  role: string;
  color: string;
}

export interface Task {
  label: string;
  done: boolean;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  category: Category;
  status: Status;
  progress: number;
  due: string; // ISO
  colors: [string, string, string];
  cover: 'arc' | 'grid' | 'stack' | 'sun' | 'wave' | 'type';
  team: string[];
  description: string;
  tasks: Task[];
  pinned?: boolean;
}

export const MEMBERS: Member[] = [
  { id: 'ar', name: 'Ana Restrepo', role: 'Dirección de arte', color: '#d4502a' },
  { id: 'mv', name: 'Mateo Vargas', role: 'Diseño UI', color: '#2b6cb0' },
  { id: 'lc', name: 'Lucía Cárdenas', role: 'Tipografía', color: '#2f7d5b' },
  { id: 'dp', name: 'Daniel Pérez', role: 'Ilustración', color: '#b97d12' },
  { id: 'sg', name: 'Sara Gómez', role: 'Motion', color: '#cf4a72' },
  { id: 'jm', name: 'Juan Mejía', role: 'Desarrollo', color: '#3d4048' },
];

export const memberById = (id: string) => MEMBERS.find((m) => m.id === id)!;

export const CATEGORIES: Category[] = ['Branding', 'Web', 'Editorial', 'Producto'];

export const PROJECTS: Project[] = [
  {
    id: 'cafe-altura',
    name: 'Café Altura',
    client: 'Tostadores del Quindío',
    category: 'Branding',
    status: 'En curso',
    progress: 68,
    due: '2027-01-14',
    colors: ['#3b2418', '#d9a066', '#f3e6d3'],
    cover: 'sun',
    team: ['ar', 'lc', 'dp'],
    pinned: true,
    description:
      'Identidad para una marca de café de especialidad: logotipo, empaques por finca y un sistema de etiquetas que cambia con cada cosecha.',
    tasks: [
      { label: 'Exploración de logotipo', done: true },
      { label: 'Paleta y tipografía', done: true },
      { label: 'Empaque de 250 g', done: false },
      { label: 'Manual de marca', done: false },
    ],
  },
  {
    id: 'ruta-norte',
    name: 'Ruta Norte',
    client: 'Movilidad Urbana',
    category: 'Producto',
    status: 'En revisión',
    progress: 86,
    due: '2026-12-28',
    colors: ['#0f2d3d', '#2b9cc4', '#e8f4f8'],
    cover: 'wave',
    team: ['mv', 'jm', 'sg'],
    pinned: true,
    description:
      'App para planear viajes en bus y bicicleta. Rediseño del flujo de recarga y del mapa en tiempo real.',
    tasks: [
      { label: 'Mapa en tiempo real', done: true },
      { label: 'Flujo de recarga', done: true },
      { label: 'Pruebas con usuarios', done: true },
      { label: 'Ajustes de accesibilidad', done: false },
    ],
  },
  {
    id: 'revista-oriente',
    name: 'Revista Oriente',
    client: 'Editorial Montaña',
    category: 'Editorial',
    status: 'En curso',
    progress: 42,
    due: '2027-02-03',
    colors: ['#1f1d1a', '#c94f3d', '#efe9dd'],
    cover: 'type',
    team: ['lc', 'ar'],
    description:
      'Rediseño de una revista cultural trimestral: retícula, portadas y una familia tipográfica para titulares.',
    tasks: [
      { label: 'Retícula base', done: true },
      { label: 'Portada número 12', done: false },
      { label: 'Plantillas de artículo', done: false },
    ],
  },
  {
    id: 'verde-vivo',
    name: 'Verde Vivo',
    client: 'Vivero La Ceja',
    category: 'Web',
    status: 'En curso',
    progress: 55,
    due: '2027-01-22',
    colors: ['#173a2a', '#6fbf73', '#eef6e9'],
    cover: 'arc',
    team: ['mv', 'dp', 'jm'],
    pinned: true,
    description:
      'Tienda en línea para un vivero: catálogo con fichas de cuidado, calculadora de riego y envíos programados.',
    tasks: [
      { label: 'Arquitectura del sitio', done: true },
      { label: 'Fichas de producto', done: true },
      { label: 'Calculadora de riego', done: false },
      { label: 'Checkout', done: false },
    ],
  },
  {
    id: 'sonido-local',
    name: 'Sonido Local',
    client: 'Festival Río Abajo',
    category: 'Branding',
    status: 'Entregado',
    progress: 100,
    due: '2026-11-30',
    colors: ['#2a1442', '#ff8a3d', '#ffe9d6'],
    cover: 'stack',
    team: ['sg', 'dp', 'ar'],
    description:
      'Identidad animada para un festival de música: afiches, piezas para redes y señalética del evento.',
    tasks: [
      { label: 'Afiche principal', done: true },
      { label: 'Kit para redes', done: true },
      { label: 'Señalética', done: true },
    ],
  },
  {
    id: 'banco-semilla',
    name: 'Banco Semilla',
    client: 'Cooperativa Andina',
    category: 'Web',
    status: 'En revisión',
    progress: 78,
    due: '2027-01-08',
    colors: ['#14213d', '#fca311', '#f5f1e8'],
    cover: 'grid',
    team: ['mv', 'jm'],
    description:
      'Sitio institucional y simulador de ahorro para una cooperativa. Foco en lenguaje claro y lectura en móvil.',
    tasks: [
      { label: 'Simulador de ahorro', done: true },
      { label: 'Páginas de producto', done: true },
      { label: 'Revisión legal de textos', done: false },
    ],
  },
  {
    id: 'atlas-barro',
    name: 'Atlas de Barro',
    client: 'Museo de la Cerámica',
    category: 'Editorial',
    status: 'Entregado',
    progress: 100,
    due: '2026-10-18',
    colors: ['#4a2c21', '#c8734a', '#f2e3d5'],
    cover: 'arc',
    team: ['lc', 'dp'],
    description: 'Catálogo impreso de una colección de cerámica precolombina, con fotografía y mapas.',
    tasks: [
      { label: 'Fotografía de piezas', done: true },
      { label: 'Mapas', done: true },
      { label: 'Impresión', done: true },
    ],
  },
  {
    id: 'pulso',
    name: 'Pulso',
    client: 'Clínica Deportiva',
    category: 'Producto',
    status: 'En curso',
    progress: 24,
    due: '2027-03-10',
    colors: ['#101820', '#e94f37', '#f6f7eb'],
    cover: 'wave',
    team: ['mv', 'sg', 'jm'],
    description: 'Panel para entrenadores: seguimiento de cargas de entrenamiento y alertas de recuperación.',
    tasks: [
      { label: 'Entrevistas', done: true },
      { label: 'Mapa de flujos', done: false },
      { label: 'Prototipo navegable', done: false },
    ],
  },
];

export const WEEK_HOURS = [
  { label: 'Lun', value: 31 },
  { label: 'Mar', value: 38 },
  { label: 'Mié', value: 27 },
  { label: 'Jue', value: 44 },
  { label: 'Vie', value: 36 },
  { label: 'Sáb', value: 12 },
  { label: 'Dom', value: 4 },
];

export const MONTH_HOURS = [
  { label: 'Sem 1', value: 142 },
  { label: 'Sem 2', value: 168 },
  { label: 'Sem 3', value: 151 },
  { label: 'Sem 4', value: 192 },
];

export const ACTIVITY = [
  { who: 'mv', what: 'subió 4 pantallas a', target: 'Ruta Norte', when: 'hace 12 min' },
  { who: 'lc', what: 'aprobó la retícula de', target: 'Revista Oriente', when: 'hace 1 h' },
  { who: 'dp', what: 'comentó en', target: 'Café Altura', when: 'hace 3 h' },
  { who: 'sg', what: 'exportó la animación de', target: 'Sonido Local', when: 'ayer' },
  { who: 'jm', what: 'publicó una versión de', target: 'Banco Semilla', when: 'ayer' },
];
