import { useEffect, useState } from "react";
import { useLocalStorage } from "../Hooks/useLoacalStorage";
import { login } from "../services/api";
import { useNavigate } from "react-router-dom";
import { ShoppingcartContext, type Cartitem } from "./ShoppingCartContextDef";

interface ShoppingCartProvider {
    children: React.ReactNode;
}

export function ShoppingCartProvider({ children }: ShoppingCartProvider) {
    const [cartItems, setCartItems] = useLocalStorage<Cartitem[]>("cartItems", []);

    const handleIncreaseProductQty = (id: number) => {
        setCartItems((currentItems) => {
            const SelectedItem = currentItems.find((item) => item.id === id);

            if (SelectedItem == null) {
                return [...currentItems, { id: id, qty: 1 }];
            } else {
                return currentItems.map((item) =>
                    item.id === id ? { ...item, qty: item.qty + 1 } : item
                );
            }
        });
    };

    const handleDecreaseProductQty = (id: number) => {
        setCartItems((currentItems) => {
            const SelectedItem = currentItems.find((item) => item.id === id);

            if (SelectedItem?.qty === 1) {
                return currentItems.filter((item) => item.id !== id)
            } else {
                return currentItems.map((item) =>
                    item.id === id ? { ...item, qty: item.qty - 1 } : item
                );
            }

        })
    };

    const getProductQty = (id: number) => {
        return cartItems.find(item => item.id == id)?.qty || 0
    }

    const handleRemoveProducrt = (id: number) => {
        setCartItems(currentItems => currentItems.filter(item => item.id != id))
    }

    const cartQty = cartItems.reduce((totalQty, item) => totalQty + item.qty, 0);

    const [isLogin, setIsLogin] = useState(false);

    const navigate = useNavigate()

    const handleLogin = (username: string, password: string) => {
        login(username, password,).finally(() => {
            const token = "FAOIHFNJAHNGOANJWAWFAHIWJIjkjhkfakflkaj"
            localStorage.setItem("token", token)
            setIsLogin(true);
            navigate("/");
        });
    }

    const handleLogOut = () => {
        setIsLogin(false);
        navigate("/login");
        localStorage.removeItem("token")
    }

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (token) {
            setIsLogin(true)
        }
    }, [])

    return (
        <ShoppingcartContext.Provider value={{
            cartItems,
            handleIncreaseProductQty,
            handleDecreaseProductQty,
            getProductQty,
            handleRemoveProducrt,
            handleLogin,
            cartQty,
            isLogin,
            handleLogOut,
        }}>
            {children}
        </ShoppingcartContext.Provider>
    );
}
