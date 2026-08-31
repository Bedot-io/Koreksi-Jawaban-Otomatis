import SideNav from '../components/SideNav'
import TopNav from '../components/TopNav'
import MobileNav from '../components/MobileNav'
import KpiCards from '../components/KpiCards'
import ActiveVehicles from '../components/ActiveVehicles'
import UpcomingAppointments from '../components/UpcomingAppointments'

export default function Dashboard() {
  return (
    <div className="text-on-background font-body-md bg-background min-h-screen flex overflow-hidden">
      <SideNav />

      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        <TopNav />

        <main className="p-lg flex-1 bento-grid max-w-[1600px] mx-auto w-full">
          <div className="bento-item-12 flex justify-between items-end mb-sm">
            <div>
              <h2 className="font-display-lg text-display-lg text-on-background mb-xs">
                Workshop Overview
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Real-time status of operations and scheduled tasks.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-sm bg-surface-container-high px-md py-sm rounded-lg border border-outline-variant">
              <span className="material-symbols-outlined text-primary">schedule</span>
              <span className="font-label-md text-label-md text-on-background">14:32 PM</span>
            </div>
          </div>

          <KpiCards />
          <ActiveVehicles />
          <UpcomingAppointments />
        </main>
      </div>

      <MobileNav />
    </div>
  )
}
