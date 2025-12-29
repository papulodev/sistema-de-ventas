import { LogOut } from 'lucide-react';

interface LogoutProps {
  onClick: () => void;
}

function Logout({ onClick }: LogoutProps) {
  return (
    <div className='px-3'>
      <button className='flex items-center w-full space-x-3 px-3 py-2.5 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors cursor-pointer' onClick={onClick}>
        <span
          className={`bg-gray-700 rounded text-gray-300 flex items-center justify-center p-1`}
        >
          <LogOut />
        </span>
        <span className="text-sm md:text-base">Cerrar Session</span>
      </button>

    </div>
  )
}

export default Logout