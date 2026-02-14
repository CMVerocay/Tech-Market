import { IRegisterFormValues } from "@/interfaces/Register/IRegisterFormValues";
import * as Yup from 'yup';

export const registerInitialValues: IRegisterFormValues = {
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
    address: "",
    phone: "",
};

export const registerValidationSchema = Yup.object({
    email: Yup.string()
    .email('Correo electrónico inválido')
    .required('El email es un campo obligatorio'),

    password: Yup.string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .required('La contraseña es un campo obligatorio'),

    confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Ambas contraseñas deben coincidir')
    .required('La confirmación de la contraseña es un campo obligatorio'),

    name: Yup.string()
    .required('El nombre es un campo obligatorio'),

    address: Yup.string()
    .required('La dirección es un campo obligatorio'),

    phone: Yup.string()
    .matches(/^[0-9]+$/, 'El teléfono debe contener solo números')
    .required('El teléfono es un campo obligatorio'),
});