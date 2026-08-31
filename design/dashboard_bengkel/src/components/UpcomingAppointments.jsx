import { appointments } from '../data'

export default function UpcomingAppointments() {
  return (
    <div className="bento-item bento-item-4 glass-card rounded-xl shadow-sm flex flex-col overflow-hidden">
      <div className="p-md border-b border-outline-variant bg-surface-container-lowest">
        <h3 className="font-title-lg text-title-lg text-on-background">
          Upcoming Appointments
        </h3>
      </div>
      <div className="p-sm flex flex-col gap-xs overflow-y-auto">
        {appointments.map((a) => (
          <div
            key={a.id}
            className="flex items-start gap-sm p-sm rounded-lg hover:bg-surface-container transition-colors cursor-pointer border border-transparent hover:border-outline-variant"
          >
            <div className="flex flex-col items-center justify-center bg-surface-container-high rounded p-2 min-w-[50px]">
              <span className="font-label-md text-label-md text-on-surface-variant uppercase text-xs">
                {a.month}
              </span>
              <span className="font-title-lg text-title-lg font-bold text-on-background leading-none">
                {a.day}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h4 className="font-body-md text-body-md font-medium text-on-background">
                  {a.vehicle}
                </h4>
                <span className="font-label-md text-label-md text-on-surface-variant">
                  {a.time}
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                {a.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="p-sm border-t border-outline-variant mt-auto">
        <button className="w-full text-primary font-label-md text-label-md py-2 rounded-lg hover:bg-primary-container/10 transition-colors flex items-center justify-center gap-sm">
          Open Calendar{' '}
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </button>
      </div>
    </div>
  )
}
