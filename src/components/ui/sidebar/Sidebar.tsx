import { Menu, ShoppingBag } from 'lucide-react';
import { useSidebarStore } from '../../../store/SidebarStore';
import { Button } from '@heroui/react';
import SidebarFooter from './SidebarFooter';
import SidebarNav from './SidebarNav';
import { anotherMenuItems, navMenuItems } from './site';
import { useAuthStore } from '../../../store/AuthStore';
import CloseSidebar from './buttons/CloseSidebar';
import Logout from './buttons/Logout';

function Sidebar() {
  const isSidebarOpen = useSidebarStore((state) => state.sidebarOpen);
  const setIsSidebarOpen = useSidebarStore((state) => state.setSidebarOpen);

  const { loginOut } = useAuthStore();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const handleLogout = async () => {
    await loginOut();
  }

  return (
    <>
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-gray-900 border-b border-gray-800 z-30 px-4 py-4 flex items-center justify-between">
        <Button
          onPress={toggleSidebar}
          className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg cursor-pointer transition-colors"
        >
          <Menu className="w-6 h-6" />
        </Button>
        {/* Imagen de perfil de usuario */}
        <img
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Tom"
          alt="Tom Cook"
          className="w-8 h-8 rounded-full"
        />
      </div>

      {/* Overlay para cerrar el sidebar en mobile */}
      {isSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:relative inset-y-0 left-0 z-50 w-72 bg-gray-900 text-gray-300 flex flex-col border-r border-gray-800 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0`}
      >
        {/* Logo y botón cerrar */}
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <h1 className="font-bold md:text-xl">PapuVentas</h1>
          </div>
          <CloseSidebar closeSidebar={closeSidebar} />
        </div>

        {/* Main Menu */}
        <SidebarNav navMenuItems={navMenuItems} />

        <div className="px-3 py-4 border-t border-gray-800">
          <SidebarNav navMenuItems={anotherMenuItems} />
          <Logout onClick={handleLogout} />
        </div>

        {/* User Profile */}
        <SidebarFooter />
      </div>
    </>
  );
}

export default Sidebar;
