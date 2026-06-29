import { createContext, useContext } from "react";

export interface Cartitem {
    id: number;
    qty: number
}

export interface ShoppingCartContext {
    cartItems: Cartitem[];
    handleIncreaseProductQty: (id: number) => void;
    handleDecreaseProductQty: (id: number) => void;
    handleRemoveProducrt: (id: number) => void;
    getProductQty: (id: number) => number;
    handleLogin: (username:string,password:string) => void;
    handleLogOut: () => void;
    cartQty: number;
    isLogin: boolean
}

export const ShoppingcartContext = createContext({} as ShoppingCartContext);

export function useShoppingcartContext() {
    return useContext(ShoppingcartContext);
}
