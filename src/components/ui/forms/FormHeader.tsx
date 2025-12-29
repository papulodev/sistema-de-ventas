import { ShoppingBag } from 'lucide-react'

interface FormHeaderProps {
  title: string;
  subtitle: string;
}

function FormHeader({
  title,
  subtitle
}: FormHeaderProps) {
  return (
    <div className="flex flex-col items-center mb-8">
      <div className="bg-background p-4 rounded-2xl mb-6">
        <ShoppingBag className='w-10 h-10' />
      </div>
      <div className="p-0">
        <h2 className="text-2xl font-bold text-center">
          {title}
        </h2>
        <p className="text-center text-gray-500 mt-2">
          {subtitle}
        </p>
      </div>
    </div>
  )
}

export default FormHeader