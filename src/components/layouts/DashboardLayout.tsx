import { Outlet } from "react-router-dom";
import Sidebar from "../ui/sidebar/Sidebar";
function DashboardLayout() {
  return (
    <main className="flex h-screen overflow-hidden text-white">
      <Sidebar />
      <section className="flex-1 overflow-auto">
        <Outlet />
      </section>
    </main>
  )
}

export default DashboardLayout