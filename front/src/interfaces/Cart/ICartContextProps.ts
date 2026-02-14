import { IProduct } from "../Product/IProduct";

export interface ICartContextProps {
    cartItems: IProduct[];
    addToCart: (product: IProduct) => void;
    removeFromCart: (productId: number) => void;
    clearCart: () => void;
    getTotal: () => number;
    getIdItems: () => number[];
    getItemsCount: () => number;
}