"use client";

import { useFormik } from "formik";
import { initialValuesLogin, loginValidationSchema } from "../../validators/loginSchema";
import { useState } from "react";
import { loginUserService } from "@/utils/auth.helper";
import { ILoginFormValues } from "@/interfaces/Login/ILoginFormValues";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

const LoginForm = () => {

    const { setDataUser } = useAuth()
    const router = useRouter();

    const formik = useFormik<ILoginFormValues>({
        initialValues: initialValuesLogin,
        validationSchema: loginValidationSchema,
        onSubmit: async (values, {resetForm}) => {
            const response = await loginUserService(values);
            setDataUser(response); 
            console.log("Sesión iniciada", response);
            resetForm()
            router.push('/')
        }
    });

    return (
        <div className="w-[350px] flex items-center justify-center">
            <form className="w-full" onSubmit={formik.handleSubmit}>
                <div className="text-chocolate flex flex-col">
                <label htmlFor="email">Correo electrónico</label>
                <input
                    className="bg-bone text-chocolate w-full p-2 box-border rounded"
                    type="email"
                    id="email"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                />
                <p className="text-sm text-red-600 mt-1 min-h-4">{formik.errors.email ?? ""}</p>
                </div>
                <div className="text-chocolate mt-8 flex flex-col">
                    <label htmlFor="password">Contraseña</label>
                    <input
                        className="bg-bone text-chocolate w-full p-2 box-border rounded"
                        type="password"
                        id="password"
                        name="password"
                        value={formik.values.password}
                        onChange={formik.handleChange}
                    />
                    <p className="text-sm text-red-600 mt-1 min-h-4">{formik.errors.password ?? ""}</p>
                </div>
                <div className="flex justify-center">
                  <button className=" bg-wine text-bone h-[35px] w-[200px] mt-10 rounded cursor-pointer" type="submit" disabled={formik.isSubmitting}>
                      {formik.isSubmitting ? "Iniciando sesión..." : "Iniciar Sesión"}
                  </button>
                </div>
            </form>
        </div>
    )
}

export default LoginForm