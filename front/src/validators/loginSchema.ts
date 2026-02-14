import { ILoginFormValues } from "../interfaces/Login/ILoginFormValues";
import * as Yup from 'yup';


export const initialValuesLogin: ILoginFormValues = {
        email: '',
        password: ''
};

export const loginValidationSchema = Yup.object({
    email: Yup.string()
    .email('Correo electrónico inválido')
    .required('El email es un campo obligatorio'),
    password: Yup.string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .required('La contraseña es un campo obligatorio')
})