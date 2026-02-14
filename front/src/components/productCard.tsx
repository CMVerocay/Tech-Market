'use client'

import { ICardProps } from "../interfaces/Product/ICardProps";
import { useAuth } from "../contexts/AuthContext";
import { useRouter } from "next/navigation";
import { IProduct } from "../interfaces/Product/IProduct";

const ProductCard = ({ product }: ICardProps) => {
    const {dataUser} = useAuth()
    const router = useRouter();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();

        if(!dataUser) {
            alert("Por favor, inicia sesión para añadir productos al carrito");
            router.push("/login")
        } else {
            const key = `cart_${dataUser.user.id}`; 
            const cart: IProduct[] = JSON.parse(localStorage.getItem(key) || "[]")
            const productExist = cart.some((item: IProduct) => {
                if(item.id === product.id) return true;
                return false;
            })
            if(productExist) {
                alert("Ya tienes este producto en el carrito")
                router.push("/cart")
                return;
            }
            else {
            cart.push(product)
            localStorage.setItem(key, JSON.stringify(cart))
            alert("Producto añadido al carrito")
        }
        
    }
};

    return (
        <div key={product.id} className=" bg-bone w-[360px] h-[500px] rounded-3xl shadow-sand shadow-md flex flex-col items-center justify-around p-4 mt-15">
            <img src={product.image} alt={`Image product ${product.name}`} className=" w-80 h-80" />

            <p className="text-chocolate text-3xl">{product.name}</p>

            <p className="text-chocolate text-3xl">${product.price}</p>

            <button className="text-bone bg-wine h-8 rounded-3xl px-4 mt-3 mb-3 border border-chocolate hover:bg-bone hover:text-wine transition cursor-pointer" onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                handleAddToCart(e);
            }}>Añadir al carrito</button>
        </div>
    );
};

export default ProductCard;