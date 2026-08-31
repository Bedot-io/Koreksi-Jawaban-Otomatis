import { Link } from 'react-router-dom'
import { navItems } from '../data'

export default function SideNav() {
  return (
    <nav className="bg-surface-container dark:bg-surface-container docked left-0 h-screen w-64 border-r border-outline-variant dark:border-outline flat no shadows flex flex-col py-lg gap-sm hidden md:flex z-40 relative">
      <div className="px-md mb-lg flex items-center gap-md">
        <img
          className="w-10 h-10 rounded-lg object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCO_S2YF4hjJSRuWkPkscemuUyaTJTOJ1rUWmGv0q6Sc1I2O6UXfMsFtS5MCCSa8cZFYm4FtARacietZQHCj_BAty80NG7MCxesMTmCMFe5t1fc_KGd4uYwF8GBZ1uZb8vyCj8LSDpFG9YfSIGjOMOZGj2AY6C-H3xExGdNoaKqsXMb0DBoGGa9Mybg5_ZrKqhwz3_qoxCn_1AU9hsSiKtNkFgyGik8dNthiVUqioqUUjD_-3dzxnIZ"
          alt="AutoLogic Workshop logo"
        />
        <div>
          <h1 className="font-headline-md text-headline-md font-bold text-primary">
            Main Workshop
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Bay 01 Active
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-xs px-sm flex-1">
        {navItems.map((item) => {
          const base = 'flex items-center gap-md px-md py-sm rounded-lg transition-all cursor-pointer'
          const active = item.active
            ? 'text-primary dark:text-primary-fixed-dim font-bold bg-secondary-container dark:bg-secondary-container/20'
            : 'text-on-surface-variant dark:text-on-surface-variant hover:bg-secondary-container dark:hover:bg-secondary-container/20'
          const content = (
            <>
              <span
                className="material-symbols-outlined"
                style={item.active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="font-label-md text-label-md">{item.label}</span>
            </>
          )
          return item.to ? (
            <Link key={item.label} to={item.to} className={`${base} ${active}`}>
              {content}
            </Link>
          ) : (
            <a key={item.label} href="#" className={`${base} ${active}`}>
              {content}
            </a>
          )
        })}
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
