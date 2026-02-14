'use client'

import { useState, useEffect } from "react";
import { IProduct } from "../../interfaces/Product/IProduct";
import { useAuth } from "../../contexts/AuthContext";
import { createOrder } from "../../utils/orders.helper";

const CartView = () => {
    const {dataUser} = useAuth();
    const [cart, setCart] = useState<IProduct[]>([]);
    const [totalCart, setTotalCart] = useState<number>(0);

    useEffect(() => {

        if (!dataUser?.user?.id) return;

        const key = `cart_${dataUser.user.id}`;

        const storedCart = JSON.parse(localStorage.getItem(key) || "[]"); 
        if (storedCart) {
            let totalCart = 0;
            storedCart.map((product: IProduct) => {
                totalCart = totalCart + product.price;
            })
            setTotalCart(totalCart)
            setCart(storedCart)
        }

    }, [dataUser]);

    const handleCheckout = async () => { 
        if(dataUser?.token) {
        const idProducts = cart?.map((product) => product.id)
        await createOrder(dataUser?.token, idProducts)
        setCart([]) 
        setTotalCart(0) 
        
        const key = `cart_${dataUser.user.id}`; 
        localStorage.setItem(key, "[]") 
        
    }
    
}


  return (
    <div className="text-chocolate w-full min-h-screen flex flex-col md:flex-row justify-center md:items-start gap-4 md:gap-20 p-4 md:p-50">
        <div className="bg-bone w-full md:w-1/2 max-w-[450px] p-4 md:p-6 rounded-xl shadow-lg">
            <h2 className="text-chocolate text-3xl font-semibold mb-6">Tu carrito🛒</h2>
            
            {cart.length ? 
            cart.map((product) => {
                return (
                    <div key={product.id} className="border-b border-chocolate/20 pb-4 mb-4">
                        <p className="text-xl font-semibold">{product.name}</p>
                        <p className="text-lg">Precio ${product.price}</p>
                    </div>
                )
            }) : (
                <div className="text-xl text-center py-10">No tienes productos en tu carrito</div>
            )}
        </div>
        
        <div className="bg-bone w-full md:w-[300px] h-fit p-5 rounded-xl shadow-lg flex flex-col items-center">
            
            <p className="text-2xl font-semibold">Total: ${totalCart}</p>

            <button onClick={handleCheckout} className="bg-wine text-bone px-6 py-3 rounded-xl text-lg border border-chocolate hover:bg-bone hover:text-wine transition cursor-pointer mt-4">Comprar</button>
        </div>
    </div>
  )
}

export default CartView