import { useRef, useEffect } from 'react'

export default function App() {
  const timeRef = useRef(null)

  useEffect(() => {
    function updateTime() {
      const now = new Date()
      const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      if (timeRef.current) timeRef.current.textContent = timeString
    }
    updateTime()
    const interval = setInterval(updateTime, 60000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="text-on-background font-body-md bg-background min-h-screen flex overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        <TopNav />
        <main className="p-lg flex-1 bento-grid max-w-[1600px] mx-auto w-full">
          <DashboardHeader timeRef={timeRef} />
          <KpiCards />
          <ActiveVehicles />
          <UpcomingAppointments />
        </main>
      </div>
      <MobileNav />
    </div>
  )
}

function Sidebar() {
  return (
    <nav className="bg-surface-container dark:bg-surface-container docked left-0 h-screen w-64 border-r border-outline-variant dark:border-outline flat no shadows flex flex-col py-lg gap-sm hidden md:flex z-40 relative">
      <div className="px-md mb-lg flex items-center gap-md">
        <img
          className="w-10 h-10 rounded-lg object-cover"
          data-alt="A modern, high-tech automotive workshop logo featuring a stylized geometric gear and wrench icon in primary blue and dark grey, set against a pristine white background. The logo design is crisp, clean, and communicates professional precision and modern automotive diagnostics."
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCO_S2YF4hjJSRuWkPkscemuUyaTJTOJ1rUWmGv0q6Sc1I2O6UXfMsFtS5MCCSa8cZFYm4FtARacietZQHCj_BAty80NG7MCxesMTmCMFe5t1fc_KGd4uYwF8GBZ1uZb8vyCj8LSDpFG9YfSIGjOMOZGj2AY6C-H3xExGdNoaKqsXMb0DBoGGa9Mybg5_ZrKqhwz3_qoxCn_1AU9hsSiKtNkFgyGik8dNthiVUqioqUUjD_-3dzxnIZ"
          alt="Logo"
        />
        <div>
          <h1 className="font-headline-md text-headline-md font-bold text-primary">Main Workshop</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Bay 01 Active</p>
        </div>
      </div>
      <div className="flex flex-col gap-xs px-sm flex-1">
        <a className="flex items-center gap-md px-md py-sm rounded-lg text-primary dark:text-primary-fixed-dim font-bold bg-secondary-container dark:bg-secondary-container/20 transition-all cursor-pointer" href="#">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
          <span className="font-label-md text-label-md">Dashboard</span>
        </a>
        <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant dark:text-on-surface-variant hover:bg-secondary-container dark:hover:bg-secondary-container/20 transition-all cursor-pointer" href="#">
          <span className="material-symbols-outlined">directions_car</span>
          <span className="font-label-md text-label-md">Vehicles</span>
        </a>
        <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant dark:text-on-surface-variant hover:bg-secondary-container dark:hover:bg-secondary-container/20 transition-all cursor-pointer" href="#">
          <span className="material-symbols-outlined">calendar_month</span>
          <span className="font-label-md text-label-md">Scheduling</span>
        </a>
        <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant dark:text-on-surface-variant hover:bg-secondary-container dark:hover:bg-secondary-container/20 transition-all cursor-pointer" href="#">
          <span className="material-symbols-outlined">inventory_2</span>
          <span className="font-label-md text-label-md">Inventory</span>
        </a>
        <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant dark:text-on-surface-variant hover:bg-secondary-container dark:hover:bg-secondary-container/20 transition-all cursor-pointer" href="#">
          <span className="material-symbols-outlined">receipt_long</span>
          <span className="font-label-md text-label-md">Invoices</span>
        </a>
      </div>
      <div className="px-md mt-auto mb-lg">
        <button className="w-full bg-primary text-on-primary font-label-md text-label-md py-sm rounded-lg hover:bg-primary-container transition-colors shadow-sm flex items-center justify-center gap-sm">
          <span className="material-symbols-outlined text-sm">add</span> New Booking
        </button>
      </div>
      <div className="flex flex-col gap-xs px-sm mt-auto border-t border-outline-variant pt-sm">
        <a className="flex items-center gap-md px-md py-sm rounded-lg text-on-surface-variant dark:text-on-surface-variant hover:bg-secondary-container dark:hover:bg-secondary-container/20 transition-all cursor-pointer" href="#">
          <span className="material-symbols-outlined">help</span>
          <span className="font-label-md text-label-md">Support</span>
        </a>
        <a className="flex items-center gap-md px-md py-sm rounded-lg text-error hover:bg-error-container transition-all cursor-pointer" href="#">
          <span className="material-symbols-outlined">logout</span>
          <span className="font-label-md text-label-md">Logout</span>
        </a>
      </div>
    </nav>
  )
}

function TopNav() {
  return (
    <header className="bg-surface-container-lowest dark:bg-surface-container-lowest border-b border-outline-variant dark:border-outline flat no shadows flex justify-between items-center px-lg h-16 w-full sticky top-0 z-50">
      <div className="flex items-center gap-md md:hidden">
        <span className="material-symbols-outlined cursor-pointer hover:bg-surface-container-high transition-colors p-2 rounded-full">menu</span>
      </div>
      <div className="md:hidden">
        <span className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed-dim tracking-tight">AutoLogic Workshop</span>
      </div>
      <div className="hidden md:flex items-center flex-1 max-w-md">
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
          <input
            className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant rounded-full font-body-md text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            placeholder="Search vehicles, parts, invoices..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-sm">
        <button className="p-2 text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-container-high transition-colors rounded-full cursor-pointer active:scale-95 relative">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
        </button>
        <button className="p-2 text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-container-high transition-colors rounded-full cursor-pointer active:scale-95 hidden md:block">
          <span className="material-symbols-outlined">settings</span>
        </button>
        <div className="w-8 h-8 rounded-full ml-sm overflow-hidden border border-outline-variant cursor-pointer active:scale-95">
          <img
            alt="Manager Profile"
            className="w-full h-full object-cover"
            data-alt="A professional headshot of a workshop manager in their 40s, wearing a clean, branded navy blue polo shirt. The background is a slightly blurred, well-lit modern mechanic workshop. The lighting is bright and even, conveying a sense of trustworthiness and competence."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiALxZGaPODmz9yTKogpa_6lEAd8TY9WF_RB2M6rf7xVtya1vKL73cwEwJtcQ3a2biiPbJuXsiUKLILRGKEWBszfY7w18pGJl4H9xvd_ej_99H_az7QV6FQ_6JHrierbv58YsDtk0RKht62jg27O4lwO6AQm2BQY_Tx2z4MJNlZCBrbc8xyhE0Pm1B9PzY95OYg1dbkAvCnVZRUVIump2BK6qXJ9qMR8NoT4CqV63Bffi0gcRkwsnv"
          />
        </div>
      </div>
    </header>
  )
}

function DashboardHeader({ timeRef }) {
  return (
    <div className="bento-item-12 flex justify-between items-end mb-sm">
      <div>
        <h2 className="font-display-lg text-display-lg text-on-background mb-xs">Workshop Overview</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Real-time status of operations and scheduled tasks.</p>
      </div>
      <div className="hidden md:flex items-center gap-sm bg-surface-container-high px-md py-sm rounded-lg border border-outline-variant">
        <span className="material-symbols-outlined text-primary">schedule</span>
        <span className="font-label-md text-label-md text-on-background" ref={timeRef}>--:--</span>
      </div>
    </div>
  )
}

function KpiCards() {
  return (
    <>
      <div className="bento-item bento-item-4 glass-card rounded-xl p-md flex flex-col gap-sm hover:border-primary/50 transition-colors shadow-sm">
        <div className="flex justify-between items-start">
          <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Vehicles in Bay</span>
          <span className="material-symbols-outlined text-primary p-2 bg-primary-fixed rounded-lg">directions_car</span>
        </div>
        <div className="flex items-baseline gap-sm">
          <span className="font-display-lg text-display-lg text-on-background">12</span>
          <span className="font-body-md text-body-md text-on-surface-variant">/ 15 Cap</span>
        </div>
        <div className="w-full bg-surface-variant h-1.5 rounded-full overflow-hidden mt-2">
          <div className="bg-primary h-full rounded-full" style={{ width: '80%' }}></div>
        </div>
      </div>
      <div className="bento-item bento-item-4 glass-card rounded-xl p-md flex flex-col gap-sm hover:border-primary/50 transition-colors shadow-sm">
        <div className="flex justify-between items-start">
          <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Bookings Today</span>
          <span className="material-symbols-outlined text-secondary p-2 bg-secondary-fixed rounded-lg">event_available</span>
        </div>
        <div className="flex items-baseline gap-sm">
          <span className="font-display-lg text-display-lg text-on-background">24</span>
          <span className="font-body-md text-body-md text-tertiary font-medium bg-tertiary-fixed px-2 py-0.5 rounded text-xs">+3 Walk-ins</span>
        </div>
        <div className="flex gap-1 mt-2">
          <div className="h-1.5 flex-1 bg-secondary rounded-l-full"></div>
          <div className="h-1.5 flex-1 bg-secondary"></div>
          <div className="h-1.5 flex-1 bg-secondary"></div>
          <div className="h-1.5 flex-1 bg-surface-variant rounded-r-full"></div>
        </div>
      </div>
      <div className="bento-item bento-item-4 glass-card rounded-xl p-md flex flex-col gap-sm hover:border-primary/50 transition-colors shadow-sm">
        <div className="flex justify-between items-start">
          <span className="font-label-md text-label-md text-error uppercase tracking-wider font-bold">Low Stock Parts</span>
          <span className="material-symbols-outlined text-error p-2 bg-error-container rounded-lg">warning</span>
        </div>
        <div className="flex items-baseline gap-sm">
          <span className="font-display-lg text-display-lg text-on-background">7</span>
          <span className="font-body-md text-body-md text-on-surface-variant">Items</span>
        </div>
        <p className="font-body-md text-body-md text-on-surface-variant text-sm mt-1 truncate">Oil Filters (Type C), Brake Pads (Front)...</p>
      </div>
    </>
  )
}

function ActiveVehicles() {
  const vehicles = [
    { make: 'Ford Ranger', reg: 'ABC 123', service: 'Full Service', bay: 'Bay 01', status: 'In Progress', statusClass: 'bg-primary-fixed text-primary' },
    { make: 'Toyota Corolla', reg: 'XYZ 789', service: 'Brake Inspection', bay: 'Bay 03', status: 'Checking', statusClass: 'bg-[#fff3cd] text-[#856404]' },
    { make: 'Honda Civic', reg: 'LMN 456', service: 'Oil Change', bay: 'Bay 02', status: 'Done', statusClass: 'bg-[#d4edda] text-[#155724]' },
  ]

  return (
    <div className="bento-item bento-item-8 glass-card rounded-xl shadow-sm flex flex-col overflow-hidden">
      <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest">
        <h3 className="font-title-lg text-title-lg text-on-background">Active Vehicles</h3>
        <button className="text-primary font-label-md text-label-md hover:bg-surface-container-high px-3 py-1.5 rounded transition-colors">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low border-b border-outline-variant">
              <th className="p-sm md:p-md font-label-md text-label-md text-on-surface-variant font-medium">Vehicle / Reg</th>
              <th className="p-sm md:p-md font-label-md text-label-md text-on-surface-variant font-medium">Service</th>
              <th className="p-sm md:p-md font-label-md text-label-md text-on-surface-variant font-medium">Bay</th>
              <th className="p-sm md:p-md font-label-md text-label-md text-on-surface-variant font-medium">Status</th>
              <th className="p-sm md:p-md font-label-md text-label-md text-on-surface-variant font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="font-body-md text-body-md">
            {vehicles.map((v, i) => (
              <tr key={i} className="border-b border-outline-variant hover:bg-secondary/5 transition-colors group">
                <td className="p-sm md:p-md">
                  <div className="font-medium text-on-background">{v.make}</div>
                  <div className="text-on-surface-variant text-sm">{v.reg}</div>
                </td>
                <td className="p-sm md:p-md text-on-surface-variant">{v.service}</td>
                <td className="p-sm md:p-md text-on-surface-variant">{v.bay}</td>
                <td className="p-sm md:p-md">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${v.statusClass}`}>
                    {v.status}
                  </span>
                </td>
                <td className="p-sm md:p-md text-right">
                  <button className="text-on-surface-variant hover:text-primary transition-colors p-1">
                    <span className="material-symbols-outlined text-sm">edit</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function UpcomingAppointments() {
  const appointments = [
    { month: 'OCT', day: '24', time: '14:00', vehicle: 'Nissan Navara', desc: 'Diagnostic check - Engine light' },
    { month: 'OCT', day: '24', time: '15:30', vehicle: 'Subaru Outback', desc: 'Scheduled 100k Service' },
  ]

  return (
    <div className="bento-item bento-item-4 glass-card rounded-xl shadow-sm flex flex-col overflow-hidden">
      <div className="p-md border-b border-outline-variant bg-surface-container-lowest">
        <h3 className="font-title-lg text-title-lg text-on-background">Upcoming Appointments</h3>
      </div>
      <div className="p-sm flex flex-col gap-xs overflow-y-auto">
        {appointments.map((a, i) => (
          <div key={i} className="flex items-start gap-sm p-sm rounded-lg hover:bg-surface-container transition-colors cursor-pointer border border-transparent hover:border-outline-variant">
            <div className="flex flex-col items-center justify-center bg-surface-container-high rounded p-2 min-w-[50px]">
              <span className="font-label-md text-label-md text-on-surface-variant uppercase text-xs">{a.month}</span>
              <span className="font-title-lg text-title-lg font-bold text-on-background leading-none">{a.day}</span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h4 className="font-body-md text-body-md font-medium text-on-background">{a.vehicle}</h4>
                <span className="font-label-md text-label-md text-on-surface-variant">{a.time}</span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm">{a.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="p-sm border-t border-outline-variant mt-auto">
        <button className="w-full text-primary font-label-md text-label-md py-2 rounded-lg hover:bg-primary-container/10 transition-colors flex items-center justify-center gap-sm">
          Open Calendar <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </button>
      </div>
    </div>
  )
}

function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 w-full bg-surface-container-lowest border-t border-outline-variant flex justify-around items-center h-16 pb-safe z-50">
      <a className="flex flex-col items-center justify-center w-full h-full text-primary" href="#">
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
        <span className="text-[10px] font-medium mt-1">Dash</span>
      </a>
      <a className="flex flex-col items-center justify-center w-full h-full text-on-surface-variant hover:text-primary transition-colors" href="#">
        <span className="material-symbols-outlined">directions_car</span>
        <span className="text-[10px] font-medium mt-1">Vehicles</span>
      </a>
      <a className="flex flex-col items-center justify-center w-full h-full text-on-surface-variant hover:text-primary transition-colors" href="#">
        <span className="material-symbols-outlined">calendar_month</span>
        <span className="text-[10px] font-medium mt-1">Schedule</span>
      </a>
    </nav>
  )
}
