export interface MenuItem {
  label: string;
  route: string;
  icon: string;
}

export interface BoardCard {
  title: string;
  subtitle: string;
  meta: string;
  time: string;
}

export interface BoardColumn {
  title: string;
  count: number;
  accent?: boolean;
  items: BoardCard[];
}

export interface MaterialItem {
  code: string;
  name: string;
  unit: string;
  location: string;
  stock: string;
  minMax: string;
  status: string;
}

export interface MovementItem {
  type: string;
  material: string;
  user: string;
  qty: string;
  location: string;
  time: string;
}

export interface ShipmentItem {
  folio: string;
  client: string;
  route: string;
  status: string;
  pieces: string;
  schedule: string;
}

export interface ReportItem {
  title: string;
  description: string;
}

export const MENU_ITEMS: MenuItem[] = [
  { label: 'Dashboard', route: '/dashboard', icon: '▥' },
  { label: 'Materiales', route: '/materiales', icon: '◫' },
  { label: 'Movimientos', route: '/movimientos', icon: '↕' },
  { label: 'Embarques', route: '/embarques', icon: '▤' },
  { label: 'Reportes', route: '/reportes', icon: '◪' }
];

export const DASHBOARD_COLUMNS: BoardColumn[] = [
  {
    title: 'Dashboard',
    count: 3,
    accent: true,
    items: [
      {
        title: 'Resumen ejecutivo',
        subtitle: 'Indicadores del sistema y alertas principales',
        meta: 'KPIs generales, materiales críticos, movimientos recientes y embarques activos.',
        time: 'Activo'
      },
      {
        title: 'Vista principal',
        subtitle: 'Entrada inicial para usuario operativo',
        meta: 'Acceso visual rápido a módulos, eventos recientes y puntos de atención.',
        time: 'Now'
      }
    ]
  },
  {
    title: 'Materiales',
    count: 2,
    items: [
      {
        title: 'Catálogo de materiales',
        subtitle: 'Stock, ubicación lógica y control min-max',
        meta: 'Alta, baja, edición, consulta y filtros por código, nombre o almacén.',
        time: 'Catálogo'
      },
      {
        title: 'Alertas de inventario',
        subtitle: 'Materiales por debajo del mínimo',
        meta: 'Semáforo visual para reabastecimiento y control preventivo.',
        time: 'Crítico'
      }
    ]
  },
  {
    title: 'Movimientos',
    count: 2,
    items: [
      {
        title: 'Kardex digital',
        subtitle: 'Entradas, salidas, ajustes y transferencias',
        meta: 'Historial transaccional con trazabilidad por usuario, ubicación y fecha.',
        time: 'Hoy'
      },
      {
        title: 'Registro operativo',
        subtitle: 'Control de eventos del almacén',
        meta: 'Base para auditoría, seguimiento y reportes por periodo.',
        time: 'Log'
      }
    ]
  },
  {
    title: 'Embarques',
    count: 1,
    items: [
      {
        title: 'Bitácora de embarques',
        subtitle: 'Folio, cliente, ruta y estatus',
        meta: 'Seguimiento de salidas, packing list y programación logística.',
        time: 'Ruta'
      }
    ]
  }
];

export const MATERIALES_DATA: MaterialItem[] = [
  {
    code: 'MAT-001',
    name: 'Lámina galvanizada 1.2mm',
    unit: 'kg',
    location: 'Bodega A-02',
    stock: '85',
    minMax: '120 / 320',
    status: 'Crítico'
  },
  {
    code: 'MAT-002',
    name: 'Rollo acero SAE 1010',
    unit: 'kg',
    location: 'Bodega A-01',
    stock: '1,420',
    minMax: '500 / 2,000',
    status: 'OK'
  },
  {
    code: 'MAT-014',
    name: 'Tuerca M8 zincada',
    unit: 'pzas',
    location: 'Bodega B-07',
    stock: '1,120',
    minMax: '1,500 / 3,000',
    status: 'Bajo mínimo'
  },
  {
    code: 'MAT-029',
    name: 'Perno de ensamble 35mm',
    unit: 'pzas',
    location: 'Línea 2',
    stock: '480',
    minMax: '700 / 1,500',
    status: 'Bajo mínimo'
  }
];

export const MOVIMIENTOS_DATA: MovementItem[] = [
  {
    type: 'Entrada',
    material: 'Rollo acero SAE 1010',
    user: 'A. Romero',
    qty: '+1,250 kg',
    location: 'Bodega A / Recepción',
    time: '09:14'
  },
  {
    type: 'Salida',
    material: 'Tuerca M8 zincada',
    user: 'L. Hernández',
    qty: '-350 pzas',
    location: 'Bodega B / Picking',
    time: '10:02'
  },
  {
    type: 'Ajuste',
    material: 'Empaque corrugado',
    user: 'M. López',
    qty: '-12 cajas',
    location: 'Bodega C / Embalaje',
    time: '10:48'
  },
  {
    type: 'Transferencia',
    material: 'Perno de ensamble 35mm',
    user: 'C. Pérez',
    qty: '180 pzas',
    location: 'Bodega B → Línea 2',
    time: '11:20'
  }
];

export const EMBARQUES_DATA: ShipmentItem[] = [
  {
    folio: 'EMB-24031',
    client: 'Gestamp Querétaro',
    route: 'San Juan del Río → Querétaro',
    status: 'En preparación',
    pieces: '14 partidas',
    schedule: 'Salida 13:30'
  },
  {
    folio: 'EMB-24032',
    client: 'Metalsa',
    route: 'San Juan del Río → Celaya',
    status: 'Completo',
    pieces: '9 partidas',
    schedule: 'Salida 15:00'
  },
  {
    folio: 'EMB-24033',
    client: 'Brose',
    route: 'San Juan del Río → Puebla',
    status: 'Embarcado',
    pieces: '6 partidas',
    schedule: '11:40'
  }
];

export const REPORTES_DATA: ReportItem[] = [
  {
    title: 'Vale de entrada',
    description: 'Exportable PDF/Excel para recepción de materiales'
  },
  {
    title: 'Vale de salida',
    description: 'Documento interno para surtido y consumo'
  },
  {
    title: 'Picking list',
    description: 'Planeación de surtido por ubicación lógica'
  },
  {
    title: 'Packing list',
    description: 'Detalle de contenido del embarque'
  }
];