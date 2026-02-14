'use client'

import { useAuth } from "@/contexts/AuthContext"
import { navItems } from "@/utils/navItems"
import Link from "next/link"
import { useState } from "react"

const Navbar = () => {

    const [openMenu, setOpenMenu] = useState(false);

    const { dataUser, logout } = useAuth()

    return (
    <nav className="bg-chocolate fixed w-full z-20 top-0 start-0 border-b border-default">
      
      <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
        
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          
        <Link href="/" className="flex items-center gap-2">
          <img src="/Logo Market.png" className="h-15 w-15" alt="Market Logo" />
          <span className="text-bone self-center text-xl text-heading font-semibold whitespace-nowrap">Tech Market</span>
        </Link>

    </div>

    <button className="md:hidden text-bone text-2xl transition cursor-pointer" onClick={() => setOpenMenu(!openMenu)}>☰</button>

    <div className="hidden w-full md:block md:w-auto" id="navbar-default">
        
        <div className=" text-bone hidden md:flex items-center gap-20">
            
            {navItems.map((navigationItem) => {
                return (
                
                <Link className="text-bone font-bold hover:text-wine transition" key={navigationItem.id} href={navigationItem.route}>{navigationItem.nameToRender}</Link>
            );
            })}
        <div>
            {
              !dataUser?.token ? (
                <div className="flex items-center gap-4">
                <Link href="/login" className="bg-wine text-bone border border-bone hover:bg-bone hover:text-chocolate px-3 py-2 rounded-3xl transition cursor-pointer">Iniciar sesión</Link>
                <Link href="/register" className="bg-wine text-bone border border-bone hover:bg-bone hover:text-chocolate px-3 py-2 rounded-3xl transition cursor-pointer">Registrarse</Link>
              </div>
              ) : (
                <div>
                <Link className="text-bone font-bold" href="/dashboard">{dataUser.user.name}</Link>
              <Link href="/login">
              <button onClick={logout} className="bg-wine text-bone border border-bone hover:bg-bone hover:text-wine px-3 py-1 rounded-3xl ml-15 transition cursor-pointer">Cerrar sesión</button>
              </Link>
              </div>
              )}
        </div>

        </div>

    </div>

    </div>
    
        {openMenu && (
          <div className="md:hidden bg-chocolate border-t border-default w-full flex flex-col items-center gap-4">
            {navItems.map((navigationItem) => (
              <Link key={navigationItem.id} href={navigationItem.route} className="text-bone font-bold hover:text-wine transition mt-2" onClick={() => setOpenMenu(false)}>{navigationItem.nameToRender}</Link>
            ))}

            {!dataUser?.token ? (
              <div className="flex flex-col items-center gap-2">
                <Link href="/login" className="bg-wine text-bone px-3 py-2 rounded-3xl hover:bg-bone hover:text-wine mb-2">Iniciar sesión</Link>
                <Link href="/login" className="bg-wine text-bone px-4 py-2 rounded-3xl hover:bg-bone hover:text-wine mb-3">Registrarse</Link>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <Link href="/dashboard" onClick={() => setOpenMenu(false)} className="font-bold hover:text-wine">{dataUser.user.name}</Link>
                <button onClick={logout} className="bg-wine text-bone px-3 py-1 rounded-3xl mb-3 hover:bg-bone hover:text-wine transition cursor-pointer">Cerrar sesión</button>
              </div>
            )}

          </div>
        )}

    </nav>
    )
}

export default Navbar;