import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import ProtectedRoute from '../components/ProtectedRoute'
import DashboardLayout from '../components/layouts/DashboardLayout'
import Configurations from '../pages/Configurations'

function MyRoutes() {
  return (
    <Routes>
      <Route path='/login' element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path="configurations" element={<Configurations />} />
        </Route>
      </Route>

      <Route path="*" element={<div>404 Page Not Found</div>} />
    </Routes>
  )
}

export default MyRoutes