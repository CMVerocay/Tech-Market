import { ILoginFormValues } from "@/interfaces/Login/ILoginFormValues";
import { IRegisterFormValues } from "@/interfaces/Register/IRegisterFormValues";

export const registerUserService = async (userData: IRegisterFormValues) => {
    try {
        const response = await fetch (`http://localhost:3001/users/register`, { 
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
        });
        if (response.ok) {
            alert("Usuario registrado con éxito")
            return response.json();
        } else {
            alert("Ups no pudimos registrarte")
            throw new Error("Registro fallido");
        }
    } catch (error: any) { 
        throw new Error(error);
    }
};

export const loginUserService = async (userData: ILoginFormValues) => {
    try {
        const response = await fetch (`http://localhost:3001/users/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
        });
        if (response.ok) {
            alert("¡Bienvenido a Tech Market!")
            return response.json();
        } else {
            alert("Ups no pudimos loguearte")
            throw new Error("Logueo fallido");
        }
    } catch (error: any) {
        throw new Error(error);
}
};