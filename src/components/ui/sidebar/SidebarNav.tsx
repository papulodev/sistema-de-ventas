import type { NavMenuItems } from './site';
import { useLocation } from 'react-router-dom';

import {
  Clipboard,
  PackageOpen,
  House,
  Store,
  Settings
} from "lucide-react";
import SidebarItem from './SidebarItem';

interface SidebarNavProps {
  navMenuItems: NavMenuItems[];
  setIsOpen?: (isOpen: boolean) => void;
}

function SidebarNav({
  navMenuItems,
}: SidebarNavProps) {
  const location = useLocation();
  const iconMap = {
    House,
    Store,
    PackageOpen,
    Clipboard,
    Settings
  };

  return (
    <nav className="flex-1 px-3 space-y-2.5 overflow-y-auto">
      {navMenuItems.map((item, idx) => {
        const Icon = iconMap[item.icon as keyof typeof iconMap];
        const isActive = location.pathname === item.href;
        return (
          <SidebarItem
            key={item.label ?? idx}
            href={item.href}
            icon={Icon ? <Icon size={24} /> : null}
            isActive={!!isActive}
            label={item.label ?? ""}
          />
        );
      })}
    </nav>
  );
}

export default SidebarNav