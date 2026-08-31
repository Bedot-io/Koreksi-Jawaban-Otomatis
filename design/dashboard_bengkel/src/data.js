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

export const customers = [
  {
    id: 'CST-8892',
    name: 'Budi Santoso',
    initials: 'BS',
    contact: '0812-3456-7890',
    plate: 'B 1234 ABC',
    vehicle: "Toyota Innova '19",
    status: 'Ready',
    statusClass: 'bg-[#E8F5E9] text-[#2E7D32] border border-[#A5D6A7]',
    vehicles: [
      {
        plate: 'B 1234 ABC',
        model: 'Toyota Innova (2019)',
        vin: 'MHFK23984723',
        lastVisit: '12 Oct 2023',
      },
    ],
  },
  {
    id: 'CST-8893',
    name: 'Siti Aminah',
    initials: 'SA',
    contact: '0813-9876-5432',
    plate: 'D 4321 DEF',
    vehicle: "Honda HR-V '21",
    status: 'In Progress',
    statusClass: 'bg-[#E3F2FD] text-primary border border-[#90CAF9]',
    vehicles: [
      {
        plate: 'D 4321 DEF',
        model: 'Honda HR-V (2021)',
        vin: 'MHFK23984799',
        lastVisit: '09 Oct 2023',
      },
    ],
  },
]
