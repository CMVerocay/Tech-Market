import LoginForm from '@/components/UI/LoginView'

const LoginPage = () => {
    return (
        <div className='min-h-screen flex flex-col items-center justify-center'>
            <h1 className='text-chocolate text-2xl font-semibold mb-10'>Inicia sesión en Tech Market</h1>
            <LoginForm />
        </div>
    );
};

export default LoginPage