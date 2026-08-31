import { useEffect, useState } from 'react'

export default function TopNav() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
    }
    updateTime()
    const id = setInterval(updateTime, 60000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="bg-surface-container-lowest dark:bg-surface-container-lowest border-b border-outline-variant dark:border-outline flat no shadows flex justify-between items-center px-lg h-16 w-full sticky top-0 z-50">
      <div className="flex items-center gap-md md:hidden">
        <span className="material-symbols-outlined cursor-pointer hover:bg-surface-container-high transition-colors p-2 rounded-full">
          menu
        </span>
      </div>

      <div className="md:hidden">
        <span className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed-dim tracking-tight">
          AutoLogic Workshop
        </span>
      </div>

      <div className="hidden md:flex items-center flex-1 max-w-md">
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
            search
          </span>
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
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiALxZGaPODmz9yTKogpa_6lEAd8TY9WF_RB2M6rf7xVtya1vKL73cwEwJtcQ3a2biiPbJuXsiUKLILRGKEWBszfY7w18pGJl4H9xvd_ej_99H_az7QV6FQ_6JHrierbv58YsDtk0RKht62jg27O4lwO6AQm2BQY_Tx2z4MJNlZCBrbc8xyhE0Pm1B9PzY95OYg1dbkAvCnVZRUVIump2BK6qXJ9qMR8NoT4CqV63Bffi0gcRkwsnv"
            alt="Manager Profile"
          />
        </div>
      </div>
    </header>
  )
}
