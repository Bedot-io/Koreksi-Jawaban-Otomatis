export const navItems = [
  { label: 'Dashboard', icon: 'dashboard', active: true, to: '/' },
  { label: 'Vehicles', icon: 'directions_car', active: false, to: '/vehicles' },
  { label: 'Scheduling', icon: 'calendar_month', active: false },
  { label: 'Inventory', icon: 'inventory_2', active: false },
  { label: 'Invoices', icon: 'receipt_long', active: false },
]

export const vehicles = [
  {
    id: 1,
    name: 'Ford Ranger',
    reg: 'ABC 123',
    service: 'Full Service',
    bay: 'Bay 01',
    status: 'In Progress',
    statusClass: 'bg-primary-fixed text-primary',
  },
  {
    id: 2,
    name: 'Toyota Corolla',
    reg: 'XYZ 789',
    service: 'Brake Inspection',
    bay: 'Bay 03',
    status: 'Checking',
    statusClass: 'bg-[#fff3cd] text-[#856404]',
  },
  {
    id: 3,
    name: 'Honda Civic',
    reg: 'LMN 456',
    service: 'Oil Change',
    bay: 'Bay 02',
    status: 'Done',
    statusClass: 'bg-[#d4edda] text-[#155724]',
  },
]

export const appointments = [
  {
    id: 1,
    month: 'OCT',
    day: '24',
    vehicle: 'Nissan Navara',
    time: '14:00',
    detail: 'Diagnostic check - Engine light',
  },
  {
    id: 2,
    month: 'OCT',
    day: '24',
    vehicle: 'Subaru Outback',
    time: '15:30',
    detail: 'Scheduled 100k Service',
  },
]
