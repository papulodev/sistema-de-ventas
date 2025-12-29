function SidebarFooter() {
  return (
    <div className="p-4 border-t border-gray-800">
      <div className="flex items-center space-x-3">
        <img
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Tom"
          alt="Tom Cook"
          className="w-10 h-10 rounded-full"
        />
        <div className="flex-1">
          <p className="text-sm font-medium text-white">Tom Cook</p>
        </div>
      </div>
    </div>
  )
}

export default SidebarFooter