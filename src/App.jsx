import { Navigate, Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import Welcome from './pages/Welcome.jsx'
import Shell from './pages/Shell.jsx'
import Home from './pages/Home.jsx'
import Bookings from './pages/Bookings.jsx'
import Availability from './pages/Availability.jsx'
import Soon from './pages/Soon.jsx'
import { useStore } from './store.jsx'

function Private({ children }) {
  const { user } = useStore()
  return user ? children : <Navigate to="/" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/welcome" element={<Private><Welcome /></Private>} />
      <Route path="/dashboard" element={<Private><Shell /></Private>}>
        <Route index element={<Home />} />
        <Route path="bookings" element={<Bookings />} />
        <Route path="bookings/availability" element={<Availability />} />
        <Route path=":page" element={<Soon />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
