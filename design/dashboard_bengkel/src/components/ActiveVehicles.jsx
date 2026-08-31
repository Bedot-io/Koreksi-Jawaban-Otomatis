import { vehicles } from '../data'

export default function ActiveVehicles() {
  return (
    <div className="bento-item bento-item-8 glass-card rounded-xl shadow-sm flex flex-col overflow-hidden">
      <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest">
        <h3 className="font-title-lg text-title-lg text-on-background">Active Vehicles</h3>
        <button className="text-primary font-label-md text-label-md hover:bg-surface-container-high px-3 py-1.5 rounded transition-colors">
          View All
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low border-b border-outline-variant">
              <th className="p-sm md:p-md font-label-md text-label-md text-on-surface-variant font-medium">
                Vehicle / Reg
              </th>
              <th className="p-sm md:p-md font-label-md text-label-md text-on-surface-variant font-medium">
                Service
              </th>
              <th className="p-sm md:p-md font-label-md text-label-md text-on-surface-variant font-medium">
                Bay
              </th>
              <th className="p-sm md:p-md font-label-md text-label-md text-on-surface-variant font-medium">
                Status
              </th>
              <th className="p-sm md:p-md font-label-md text-label-md text-on-surface-variant font-medium text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="font-body-md text-body-md">
            {vehicles.map((v, i) => (
              <tr
                key={v.id}
                className={`${
                  i === vehicles.length - 1
                    ? ''
                    : 'border-b border-outline-variant'
                } hover:bg-secondary/5 transition-colors group`}
              >
                <td className="p-sm md:p-md">
                  <div className="font-medium text-on-background">{v.name}</div>
                  <div className="text-on-surface-variant text-sm">{v.reg}</div>
                </td>
                <td className="p-sm md:p-md text-on-surface-variant">{v.service}</td>
                <td className="p-sm md:p-md text-on-surface-variant">{v.bay}</td>
                <td className="p-sm md:p-md">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${v.statusClass}`}
                  >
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
