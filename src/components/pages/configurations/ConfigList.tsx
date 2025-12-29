import { Building, Layers, Lightbulb, Package, Users } from 'lucide-react';
import { dataModules } from './datamodules'
import { Link } from 'react-router-dom'

function ConfigList() {

  const iconMap = {
    Package,
    Users,
    Building,
    Layers,
    Lightbulb
  };

  return (
    <div className='flex flex-wrap gap-6 w-full px-4 py-6'>
      {dataModules.map((module, index) => {
        const Icon = iconMap[module.icon as keyof typeof iconMap];

        return (
          <Link
            key={index}
            to={module.link}
            className='flex flex-col items-center gap-4 px-4 py-5 bg-gray-900 rounded-2xl hover:bg-gray-800 transition-colors min-w-[340px]'
          >
            <div className=''>
              <Icon size={85} />
            </div>
            <div>
              <h3 className='font-bold'>{module.title}</h3>
              <p className='text-gray-400'>{module.subtitle}</p>
            </div>
          </Link>
        )
      })}
    </div>
  )
}

export default ConfigList