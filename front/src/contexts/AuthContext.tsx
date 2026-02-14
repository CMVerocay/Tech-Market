"use client"

import { IAuthContextProps } from "@/interfaces/Auth/IAuthContextProps"
import { IAuthProviderProps } from "@/interfaces/Auth/IAuthProviderProps"
import { IUserSession } from "@/interfaces/User/IUserSession"
import { createContext, useState, useEffect, useContext } from "react"
import Cookies from "js-cookie"

export const AuthContext = createContext<IAuthContextProps>({
    dataUser: null,
    setDataUser: () => {}, 
    logout: () => {},
});

export const AuthProvider: React.FC<IAuthProviderProps> = ({ children }) => { 
    const [dataUser, setDataUser] = useState<IUserSession | null>(null);

    useEffect(() => {
        
        if (dataUser) {
            localStorage.setItem("userSession", JSON.stringify(dataUser));
            Cookies.set("userSession", JSON.stringify(dataUser))
        }
    }, [dataUser]); 

    useEffect(() => {
        
        if (typeof window !== "undefined" && window.localStorage) {
            const userInfo = localStorage.getItem("userSession");
            if (userInfo) {
                setDataUser(JSON.parse(userInfo));
            }
        }
    }, []);

    const logout = () => { 
        setDataUser(null);  
        if (typeof window !== "undefined" && window.localStorage) {
        localStorage.removeItem("userSession"); 
        Cookies.remove("userSession"); 
    }
    };

    return ( 
    <AuthContext.Provider value={{ dataUser, setDataUser, logout }}> 
    
        {children}

    </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext); 