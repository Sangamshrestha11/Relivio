import {
  Boxes,
  ChartNoAxesCombined,
  ClipboardList,
  LayoutDashboard,
  MapPin,
  Route,
  Settings,
  TriangleAlert,
  Truck,
  Users,
  Warehouse,
} from 'lucide-react'

// One list controls the sidebar, the page headings and which role can open each page.
export const navigation = [
  { slug: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard, roles: ['admin', 'operations', 'warehouse', 'field', 'user'], description: 'Role-specific overview of your relief operations.' },
  { slug: 'disasters', label: 'Disaster Management', Icon: TriangleAlert, roles: ['admin', 'operations'], description: 'Record and monitor incidents across Nepal.' },
  { slug: 'areas', label: 'Affected Areas', Icon: MapPin, roles: ['admin', 'operations', 'field'], description: 'Review field assessments and estimated humanitarian needs.' },
  { slug: 'requests', label: 'Resource Requests', Icon: ClipboardList, roles: ['admin', 'operations', 'warehouse', 'field', 'user'], description: 'Submit, review, and track relief requests.' },
  { slug: 'warehouses', label: 'Warehouses & Inventory', Icon: Warehouse, roles: ['admin', 'warehouse'], description: 'Manage depots, stock levels, and inventory movements.' },
  { slug: 'allocation', label: 'Resource Allocation', Icon: Boxes, roles: ['admin', 'operations'], description: 'Estimate demand and review allocation recommendations.' },
  { slug: 'vehicles', label: 'Transportation', Icon: Truck, roles: ['admin', 'warehouse'], description: 'Manage vehicles, assignments, and trip progress.' },
  { slug: 'deliveries', label: 'Delivery Tracking', Icon: Route, roles: ['admin', 'operations', 'warehouse', 'field'], description: 'Monitor shipments and confirm receipt at destination.' },
  { slug: 'reports', label: 'Reports & Analytics', Icon: ChartNoAxesCombined, roles: ['admin', 'operations'], description: 'Analyse relief operations and export report summaries.' },
  { slug: 'users', label: 'User Management', Icon: Users, roles: ['admin'], description: 'Create staff accounts and manage assigned roles.' },
  { slug: 'settings', label: 'Settings', Icon: Settings, roles: ['admin', 'operations', 'warehouse', 'field'], description: 'Manage your workspace preferences.' },
]
