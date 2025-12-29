import { Button } from '@heroui/react'
import { X } from 'lucide-react';

interface CloseSidebarProps {
  closeSidebar: () => void;
}

function CloseSidebar({ closeSidebar }: CloseSidebarProps) {
  return (
    <Button
      onPress={closeSidebar}
      className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors"
    >
      <X className="w-6 h-6" />
    </Button>
  )
}

export default CloseSidebar