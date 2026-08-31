import { useState } from 'react'
import { Link } from 'react-router-dom'
import { customers } from '../data'

function WorkSideNav() {
  const items = [
    { label: 'Dashboard', icon: 'dashboard', to: '/' },
    { label: 'Vehicles', icon: 'directions_car', to: '/vehicles', active: true },
    { label: 'Scheduling', icon: 'calendar_month', to: '#' },
    { label: 'Inventory', icon: 'inventory_2', to: '#' },
    { label: 'Invoices', icon: 'receipt_long', to: '#' },
  ]
  return (
    <nav className="bg-surface-container docked left-0 h-screen w-64 border-r border-outline-variant flex flex-col h-full py-lg gap-sm hidden md:flex shrink-0">
      <div className="px-md pb-md">
        <div className="flex items-center gap-sm mb-lg">
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-headline-md font-bold">
            W
          </div>
          <div>
            <h2 className="font-title-lg text-title-lg font-bold text-primary">
              Main Workshop
            </h2>
            <p className="font-label-md text-label-md text-on-surface-variant">
              Bay 01 Active
            </p>
          </div>
        </div>
        <button className="w-full bg-primary text-on-primary rounded-lg py-sm font-label-md text-label-md flex items-center justify-center gap-sm hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-sm">
          <span className="material-symbols-outlined">add</span>
          New Booking
        </button>
      </div>
      <ul className="flex flex-col gap-xs flex-1 px-sm">
        {items.map((item) => (
          <li
            key={item.label}
            className={`px-md py-sm rounded-lg flex items-center gap-sm transition-all cursor-pointer active:translate-x-1 ${
              item.active
                ? 'text-primary font-bold bg-secondary-container/10'
                : 'text-on-surface-variant hover:bg-secondary-container/20'
            }`}
          >
            {item.to.startsWith('/') ? (
              <Link to={item.to} className="flex items-center gap-sm w-full">
                <span
                  className={`material-symbols-outlined ${item.active ? 'icon-fill' : ''}`}
                >
                  {item.icon}
                </span>
                <span className="font-label-md text-label-md">{item.label}</span>
              </Link>
            ) : (
              <>
                <span
                  className={`material-symbols-outlined ${item.active ? 'icon-fill' : ''}`}
                >
                  {item.icon}
                </span>
                <span className="font-label-md text-label-md">{item.label}</span>
              </>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-auto px-sm flex flex-col gap-xs border-t border-outline-variant pt-md mx-md">
        <div className="px-sm py-sm rounded-lg flex items-center gap-sm text-on-surface-variant hover:bg-secondary-container/20 transition-all cursor-pointer active:translate-x-1">
          <span className="material-symbols-outlined">help</span>
          <span className="font-label-md text-label-md">Support</span>
        </div>
        <div className="px-sm py-sm rounded-lg flex items-center gap-sm text-on-surface-variant hover:bg-secondary-container/20 transition-all cursor-pointer active:translate-x-1">
          <span className="material-symbols-outlined">logout</span>
          <span className="font-label-md text-label-md">Logout</span>
        </div>
      </div>
    </nav>
  )
}

function WorkTopNav() {
  return (
    <header className="bg-surface-container-lowest text-primary font-title-lg text-title-lg docked full-width top-0 border-b border-outline-variant flex justify-between items-center px-lg h-16 w-full sticky top-0 z-50 shrink-0">
      <div className="flex items-center gap-md">
        <div className="font-headline-md text-headline-md font-bold text-primary md:hidden">
          AutoLogic Workshop
        </div>
        <div className="relative hidden md:block">
          <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant">
            search
          </span>
          <input
            className="pl-[36px] pr-sm py-1.5 bg-surface-container-low border border-outline-variant rounded-lg text-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none w-64 md:w-96 transition-all placeholder:text-on-surface-variant"
            placeholder="Search customers, vehicles, VIN..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-md">
        <button className="text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer active:scale-95 p-xs rounded-full flex items-center justify-center">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button className="text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer active:scale-95 p-xs rounded-full flex items-center justify-center">
          <span className="material-symbols-outlined">settings</span>
        </button>
        <div className="w-8 h-8 rounded-full bg-tertiary-container overflow-hidden border border-outline-variant ml-sm cursor-pointer hover:ring-2 ring-primary transition-all">
          <img
            alt="Manager Profile"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCU4UUeDXz7KLTNtCK69JsgJ2jEfoIPOP3kC6d4Tf02t8N3bksxhyTKArYvSc-CEQ_-XoJfAsEPd_I3dam-gvfledfPdQt9oYHpV66Dybjy27XgEkpVpmZOUkvTTpX0jRJG3AQoukckV-hcBeuGaywbsMmg6L0L6Bw-KMPDYcPir9dZ63UR8PLLf2kYpVSPq7lA5mCC7BSMLALx8-3yvSnNJwmkrU7TsQ6fxJ8CvrHhsJWdIhHW3t9H"
          />
        </div>
      </div>
    </header>
  )
}

function DetailsPanel({ customer }) {
  return (
    <div className="lg:col-span-4 bg-surface-container-lowest border border-[#C8DFDB] rounded-xl flex flex-col relative overflow-hidden hidden lg:flex">
      <div className="h-24 bg-gradient-to-br from-primary to-secondary relative">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '16px 16px',
          }}
        ></div>
      </div>
      <div className="px-md pb-md relative flex-1 flex flex-col">
        <div className="w-16 h-16 rounded-xl bg-surface border-2 border-surface-container-lowest shadow-sm -mt-8 flex items-center justify-center text-primary font-headline-lg font-bold bg-white mb-sm">
          {customer.initials}
        </div>
        <div className="flex justify-between items-start mb-md">
          <div>
            <h3 className="font-title-lg text-title-lg font-bold text-on-background">
              {customer.name}
            </h3>
            <div className="flex items-center gap-xs text-on-surface-variant font-body-md text-body-md mt-1">
              <span className="material-symbols-outlined text-[16px]">call</span>
              {customer.contact}
            </div>
          </div>
          <button className="text-on-surface-variant hover:text-primary bg-surface-container-low p-1.5 rounded-lg border border-outline-variant">
            <span className="material-symbols-outlined text-[18px]">edit</span>
          </button>
        </div>
        <hr className="border-[#C8DFDB] mb-md" />
        <h4 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-sm">
          Linked Vehicles ({customer.vehicles.length})
        </h4>
        {customer.vehicles.map((v) => (
          <div
            key={v.plate}
            className="bg-surface-container-low border border-outline-variant rounded-lg p-md mb-md hover:border-primary transition-colors cursor-pointer group"
          >
            <div className="flex justify-between items-start mb-sm">
              <div className="flex items-center gap-sm">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <span className="material-symbols-outlined icon-fill">
                    directions_car
                  </span>
                </div>
                <div>
                  <div className="font-title-lg text-title-lg font-bold text-on-background group-hover:text-primary transition-colors">
                    {v.plate}
                  </div>
                  <div className="font-body-md text-body-md text-on-surface-variant">
                    {v.model}
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-sm mt-sm font-code-md text-code-md text-on-surface-variant">
              <div>
                <span className="text-[11px] uppercase tracking-wider block opacity-70">
                  VIN
                </span>
                {v.vin}
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider block opacity-70">
                  Last Visit
                </span>
                {v.lastVisit}
              </div>
            </div>
          </div>
        ))}
        <div className="mt-auto pt-md border-t border-[#C8DFDB]">
          <button className="w-full flex items-center justify-center gap-sm py-sm bg-surface-container border border-outline-variant rounded-lg font-label-md text-label-md hover:bg-surface-variant transition-colors text-on-background">
            <span className="material-symbols-outlined text-[18px]">history</span>
            View Service History
          </button>
        </div>
      </div>
    </div>
  )
}

export default function CustomerVehicle() {
  const [selectedId, setSelectedId] = useState(customers[0].id)

  const selected =
    customers.find((c) => c.id === selectedId) || customers[0]

  return (
    <div className="bg-background text-on-background flex h-screen overflow-hidden">
      <WorkSideNav />

      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        <WorkTopNav />

        <main className="flex-1 overflow-y-auto p-lg md:p-margin-desktop bg-background scroll-smooth">
          <div className="max-w-7xl mx-auto flex flex-col gap-lg">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
              <div>
                <h1 className="font-headline-lg text-headline-lg font-semibold text-on-background">
                  Customer &amp; Vehicle Management
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant mt-xs">
                  Manage client profiles, vehicle histories, and diagnostic records.
                </p>
              </div>
              <div className="flex gap-sm w-full md:w-auto">
                <button className="flex-1 md:flex-none flex items-center justify-center gap-xs px-md py-sm bg-surface-container-low border border-outline-variant rounded-lg text-primary font-label-md text-label-md hover:bg-surface-container transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    upload_file
                  </span>
                  Upload STNK
                </button>
                <button className="flex-1 md:flex-none flex items-center justify-center gap-xs px-md py-sm bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-sm">
                  <span className="material-symbols-outlined text-[18px]">
                    person_add
                  </span>
                  Add Customer
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
              <div className="lg:col-span-8 bg-surface-container-lowest border border-[#C8DFDB] rounded-xl overflow-hidden flex flex-col">
                <div className="p-md border-b border-[#C8DFDB] bg-surface-container-lowest flex justify-between items-center">
                  <h3 className="font-title-lg text-title-lg text-on-background">
                    Active Customers
                  </h3>
                  <div className="flex gap-sm">
                    <button className="p-xs text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors">
                      <span className="material-symbols-outlined">filter_list</span>
                    </button>
                    <button className="p-xs text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-container-low border-b border-[#C8DFDB] text-on-surface-variant font-label-md text-label-md">
                        <th className="p-md font-medium">Customer Name</th>
                        <th className="p-md font-medium">Contact</th>
                        <th className="p-md font-medium">Primary Vehicle</th>
                        <th className="p-md font-medium">Status</th>
                        <th className="p-md font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="font-body-md text-body-md text-on-background">
                      {customers.map((c) => (
                        <tr
                          key={c.id}
                          onClick={() => setSelectedId(c.id)}
                          className={`border-b border-[#C8DFDB] table-row-hover transition-colors cursor-pointer ${
                            c.id === selectedId ? 'bg-secondary-container/10' : ''
                          }`}
                        >
                          <td className="p-md">
                            <div className="font-medium text-primary">{c.name}</div>
                            <div className="text-[12px] text-on-surface-variant mt-0.5">
                              ID: {c.id}
                            </div>
                          </td>
                          <td className="p-md text-on-surface-variant">{c.contact}</td>
                          <td className="p-md">
                            <div>{c.plate}</div>
                            <div className="text-[12px] text-on-surface-variant mt-0.5">
                              {c.vehicle}
                            </div>
                          </td>
                          <td className="p-md">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${c.statusClass}`}
                            >
                              {c.status}
                            </span>
                          </td>
                          <td className="p-md text-right">
                            <button className="text-on-surface-variant hover:text-primary transition-colors">
                              <span className="material-symbols-outlined text-[20px]">
                                chevron_right
                              </span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="p-md border-t border-[#C8DFDB] bg-surface-container-lowest flex justify-between items-center text-on-surface-variant font-label-md text-label-md">
                  <span>Showing 1-10 of 245</span>
                  <div className="flex gap-xs">
                    <button className="p-1 rounded hover:bg-surface-container disabled:opacity-50">
                      <span className="material-symbols-outlined text-[18px]">
                        chevron_left
                      </span>
                    </button>
                    <button className="p-1 rounded hover:bg-surface-container">
                      <span className="material-symbols-outlined text-[18px]">
                        chevron_right
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              <DetailsPanel customer={selected} />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
