function VehiclesInBay() {
  return (
    <div className="bento-item bento-item-4 glass-card rounded-xl p-md flex flex-col gap-sm hover:border-primary/50 transition-colors shadow-sm">
      <div className="flex justify-between items-start">
        <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
          Vehicles in Bay
        </span>
        <span className="material-symbols-outlined text-primary p-2 bg-primary-fixed rounded-lg">
          directions_car
        </span>
      </div>
      <div className="flex items-baseline gap-sm">
        <span className="font-display-lg text-display-lg text-on-background">12</span>
        <span className="font-body-md text-body-md text-on-surface-variant">/ 15 Cap</span>
      </div>
      <div className="w-full bg-surface-variant h-1.5 rounded-full overflow-hidden mt-2">
        <div className="bg-primary h-full rounded-full" style={{ width: '80%' }}></div>
      </div>
    </div>
  )
}

function BookingsToday() {
  return (
    <div className="bento-item bento-item-4 glass-card rounded-xl p-md flex flex-col gap-sm hover:border-primary/50 transition-colors shadow-sm">
      <div className="flex justify-between items-start">
        <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
          Bookings Today
        </span>
        <span className="material-symbols-outlined text-secondary p-2 bg-secondary-fixed rounded-lg">
          event_available
        </span>
      </div>
      <div className="flex items-baseline gap-sm">
        <span className="font-display-lg text-display-lg text-on-background">24</span>
        <span className="font-body-md text-body-md text-tertiary font-medium bg-tertiary-fixed px-2 py-0.5 rounded text-xs">
          +3 Walk-ins
        </span>
      </div>
      <div className="flex gap-1 mt-2">
        <div className="h-1.5 flex-1 bg-secondary rounded-l-full"></div>
        <div className="h-1.5 flex-1 bg-secondary"></div>
        <div className="h-1.5 flex-1 bg-secondary"></div>
        <div className="h-1.5 flex-1 bg-surface-variant rounded-r-full"></div>
      </div>
    </div>
  )
}

function LowStockParts() {
  return (
    <div className="bento-item bento-item-4 glass-card rounded-xl p-md flex flex-col gap-sm hover:border-primary/50 transition-colors shadow-sm">
      <div className="flex justify-between items-start">
        <span className="font-label-md text-label-md text-error uppercase tracking-wider font-bold">
          Low Stock Parts
        </span>
        <span className="material-symbols-outlined text-error p-2 bg-error-container rounded-lg">
          warning
        </span>
      </div>
      <div className="flex items-baseline gap-sm">
        <span className="font-display-lg text-display-lg text-on-background">7</span>
        <span className="font-body-md text-body-md text-on-surface-variant">Items</span>
      </div>
      <p className="font-body-md text-body-md text-on-surface-variant text-sm mt-1 truncate">
        Oil Filters (Type C), Brake Pads (Front)...
      </p>
    </div>
  )
}

export default function KpiCards() {
  return (
    <>
      <VehiclesInBay />
      <BookingsToday />
      <LowStockParts />
    </>
  )
}
