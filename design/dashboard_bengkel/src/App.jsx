import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import CustomerVehicle from './pages/CustomerVehicle'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/work" element={<Dashboard />} />
        <Route path="/vehicles" element={<CustomerVehicle />} />
        <Route path="/customers" element={<CustomerVehicle />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
