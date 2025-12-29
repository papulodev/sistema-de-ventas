import { Button } from "@heroui/react";
import { Eye, EyeClosed } from "lucide-react";
import { Activity, useState } from "react";

interface FormInputProps {
  label: string;
  type: string;
  defaultValue?: string;
  required?: boolean;
}

function FormInput({ label, type, defaultValue, required = false }: FormInputProps) {

  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);

  return (
    <div className='space-y-2'>
      <label htmlFor={label} className="text-sm font-medium text-gray-300">
        {label}
      </label>
      <div className="relative">
        <input
          id={label}
          name={label}
          required={required}
          placeholder={`Ingrese su ${label.toLowerCase()}`}
          type={isVisible && type === "password" ? "text" : type}
          defaultValue={defaultValue}
          aria-label={
            isVisible && type === "password"
              ? "Ocultar contraseña"
              : "Mostrar contraseña"
          }
          className="text-foreground placeholder:text-gray-400 bg-white h-12 rounded-lg focus-visible:ring-2 focus-visible:ring-blue-500/50 focus:border-blue-500 w-full px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        />
        <Activity mode={type === "password" ? "visible" : "hidden"}>
          <Button
            type="button"
            aria-label="boton para ver contraseña"
            className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-9 px-3"
            onPress={toggleVisibility}
          >
            {isVisible ? (
              <Eye className="text-2xl text-default-400 pointer-events-none" />
            ) : (
              <EyeClosed className="text-2xl text-default-400 pointer-events-none" />
            )}
          </Button>
        </Activity>
      </div>
    </div>
  )
}

export default FormInput