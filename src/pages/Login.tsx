import { Form } from '@heroui/form';
import GoogleIcon from '../components/ui/icons/GoogleIcon';
import { Button } from '@heroui/react';
import FormHeader from '../components/ui/forms/FormHeader';
import { Link, useNavigate } from 'react-router-dom';
import FormInput from '../components/ui/forms/FormInput';
import { useAuthStore } from '../store/AuthStore';

function Login() {

  const navigate = useNavigate();
  const { singIn } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = formData.get('Correo electrónico') as string;
    const password = formData.get('Contraseña') as string;
    await singIn(email, password);
    navigate('/');
  };

  return (
    <div className="min-h-dvh flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-900 rounded-2xl overflow-hidden relative">
        <div className="p-4 md:p-8">
          <FormHeader
            title="Bienvenido de nuevo"
            subtitle="Inicia sesion para continuar en tu cuenta"
          />

          <Form
            onSubmit={handleSubmit}
            className="gap-6 p-0">
            <FormInput
              label="Correo electrónico"
              type="email"
              required={true}
            />

            <div>
              <FormInput
                label="Contraseña"
                type="password"
                required={true}
              />

              <Link to="#" className="text-xs text-blue-ribbon-400 hover:underline">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-blue-ribbon-700 hover:bg-blue-ribbon-800 font-medium rounded-lg transition-colors duration-200 active:scale-[0.98] inline-flex items-center justify-center whitespace-nowrap text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50">
              Iniciar sesión
            </Button>

            <div className="flex items-center my-4">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="px-4 text-sm text-gray-400">
                o continuar con
              </span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>

            <div className="grid grid-cols-1">
              <Button className="h-12 bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-blue-ribbon-300 rounded-lg flex items-center justify-center gap-2 border whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50">
                <GoogleIcon />
                <span className="whitespace-nowrap">Google</span>
              </Button>
            </div>
          </Form>

          <div className="p-0 mt-6">
            <p className="text-sm text-center text-gray-500 w-full">
              ¿No tiene cuenta?{' '}
              <Link
                to="/registro"
                className="text-blue-ribbon-400 hover:underline">
                Regístrate
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
