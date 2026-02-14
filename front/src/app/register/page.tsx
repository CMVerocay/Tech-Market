import RegisterForm from "@/components/UI/RegisterView";

export const RegisterPage = () => {
    return (
        <div className='min-h-screen flex flex-col items-center pt-24'>
            <h1 className='text-chocolate text-2xl font-semibold mt-6'>Registrate en Tech Market</h1>
            <RegisterForm/>
        </div>
    )
}

export default RegisterPage;