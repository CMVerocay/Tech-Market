'use client'

import { useAuth } from '../../contexts/AuthContext';
import Link from 'next/link';

export const DashboardView = () => {
    const {dataUser} = useAuth();
  return (
    <div className='flex justify-center pt-45 w-full h-full pb-20'>
      <div className="bg-bone shadow-lg rounded-2xl p-10 w-full max-w-2xl text-center">
        <h1 className='text-chocolate font-bold text-4xl mb-8'>Bienvenido {dataUser?.user.name} 👋🏻</h1>

        <div className=" text-chocolate space-y-4 text-lg mb-10">
        <p className='text-chocolate'>Tu correo electrónico: {dataUser?.user.email}</p>
        <p className='text-chocolate'>Tu dirección de envío: {dataUser?.user.address}</p>
        <p className='text-chocolate'>Tu teléfono: {dataUser?.user.phone}</p>
        </div>

        <Link href="/dashboard/orders" className='text-bone bg-wine border border-chocolate hover:bg-bone hover:text-wine rounded-3xl px-3 py-1 transition cursor-pointer'>Tus órdenes</Link>

      </div>
    </div>
  )
}
