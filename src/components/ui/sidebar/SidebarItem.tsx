import { NavLink } from "react-router-dom";

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  isActive?: boolean;
}

function SidebarItem({
  icon,
  label,
  href,
}: SidebarItemProps) {
  return (
    <NavLink
      to={href}
      style={({ isActive }) => ({
        backgroundColor:
          isActive ? "#364153" : "",
        color: isActive ? "#fff" : "",
      })}
      className={`flex items-center w-full space-x-3 px-3 py-2.5 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors`}
    >
      <span
        className={`w-8 h-8 bg-gray-700 rounded text-gray-300 flex items-center justify-center p-1`}
      >
        {icon}
      </span>
      <span className="text-sm md:text-base">{label}</span>
    </NavLink>
  );
}

export default SidebarItem