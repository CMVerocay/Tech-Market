"use client";

import { IRegisterFormValues } from "@/interfaces/Register/IRegisterFormValues";
import { registerInitialValues, registerValidationSchema } from "@/validators/registerSchema";
import { useFormik } from "formik";
import { registerUserService } from "@/utils/auth.helper";
import { useRouter } from "next/navigation";

const RegisterForm = () => {

    const router = useRouter();

    const formik = useFormik<IRegisterFormValues>({
        initialValues: registerInitialValues,
        validationSchema: registerValidationSchema,
        onSubmit: async (values, { resetForm }) => {
            const response = await registerUserService(values)
            console.log("Información Procesada", response);
            resetForm()
            router.push('/login')
        }
    })

    return (
        <div className="h-[800px] w-[800px] flex items-center justify-center mb-15 mt-5">

            <form onSubmit={formik.handleSubmit} className="text-chocolate w-[400px]">

                <div className="flex flex-col">
                <label htmlFor="email">Correo electrónico</label>
                <input className="bg-bone text-chocolate w-full p-2 box-border rounded" type="email" id="email" name="email" value={formik.values.email} onChange={formik.handleChange} />
                <p className="text-sm text-red-600 mt-1 min-h-4">{formik.errors.email ?? ""}</p>
                </div>

                <div className=" mt-3 flex flex-col">
                    <label htmlFor="password">Contraseña</label>
                    <input className="bg-bone text-chocolate w-full p-2 box-border rounded" type="password" id="password" name="password" value={formik.values.password} onChange={formik.handleChange} />
                <p className="text-sm text-red-600 mt-1 min-h-4">{formik.errors.password ?? ""}</p>
                </div>

                <div className=" mt-3 flex flex-col">
                    <label htmlFor="confirmPassword">Confirmación de contraseña</label>
                    <input className="bg-bone text-chocolate w-full p-2 box-border rounded" type="password" id="confirmPassword" name="confirmPassword" value={formik.values.confirmPassword} onChange={formik.handleChange} />
                <p className="text-sm text-red-600 mt-1 min-h-4">{formik.errors.confirmPassword ?? ""}</p>
                </div>

                <div className=" mt-3 flex flex-col">
                    <label htmlFor="name">Nombre</label>
                    <input className="bg-bone text-chocolate w-full p-2 box-border rounded" type="text" id="name" name="name" value={formik.values.name} onChange={formik.handleChange} />
                <p className="text-sm text-red-600 mt-1 min-h-4">{formik.errors.name ?? ""}</p>
                </div>

                <div className=" mt-3 flex flex-col">
                    <label htmlFor="address">Dirección</label>
                    <input className="bg-bone text-chocolate w-full p-2 box-border rounded" type="text" id="address" name="address" value={formik.values.address} onChange={formik.handleChange} />
                <p className="text-sm text-red-600 mt-1 min-h-4">{formik.errors.address ?? ""}</p>
                </div>

                <div className=" mt-3 flex flex-col">
                    <label htmlFor="phone">Teléfono</label>
                    <input className="bg-bone text-chocolate w-full p-2 box-border rounded" type="text" id="phone" name="phone" value={formik.values.phone} onChange={formik.handleChange} />
                <p className="text-sm text-red-600 mt-1 min-h-4">{formik.errors.phone ?? ""}</p>
                </div>

                <div className="flex justify-center">
                <button className=" bg-wine text-bone h-[35px] w-[200px] mt-8 rounded cursor-pointer" type="submit">{formik.isSubmitting ? "Registrando..." : "Registrate"}
                </button>
                </div>

                </form>

        </div>
    )
}

export default RegisterForm