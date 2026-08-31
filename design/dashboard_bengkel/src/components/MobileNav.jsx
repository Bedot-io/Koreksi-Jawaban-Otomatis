export default function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 w-full bg-surface-container-lowest border-t border-outline-variant flex justify-around items-center h-16 pb-safe z-50">
      <a className="flex flex-col items-center justify-center w-full h-full text-primary" href="#">
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
          dashboard
        </span>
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
