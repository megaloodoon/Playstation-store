import { useState, useCallback } from "react"; // اضافه شد
import Button from "../../Components/Button/Button";
import Cartitem from "../../Components/cartitem/Cartitem";
import Container from "../../Components/container/Container";
import { useShoppingcartContext } from "../../context/ShoppingCartContextDef";

function Cart() {
    const { cartItems } = useShoppingcartContext();
    // ذخیره قیمت هر محصول در یک آبجکت: { "1": 500, "2": 250 }
    const [pricesMap, setPricesMap] = useState<Record<string | number, number>>({});

    // تابعی که از Cartitem دریافت می‌کنیم تا قیمت‌ها را ذخیره کنیم
    const handlePriceLoaded = useCallback((id: string | number, price: number) => {
        setPricesMap(prev => ({
            ...prev,
            [id]: price
        }));
    }, []);

    // محاسبات
    const calculateTotal = () => {
        return cartItems.reduce((total, item) => {
            const price = pricesMap[item.id] || 0;
            return total + (price * item.qty);
        }, 0);
    };

    const totalPrice = calculateTotal();
    // فرض می‌کنیم تخفیف شما ۱۰ درصد است (می‌توانید این را داینامیک کنید)
    const discount = totalPrice * 0.1; 
    const finalPrice = totalPrice - discount;

    return (
        <div className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-900 to-black text-white p-6">
            <Container>
                <h1 className="text-right mt-5 text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 drop-shadow-lg">
                    سبد خرید شما
                </h1>

                <div className="mt-6 space-y-4">
                    {cartItems.length > 0 ? (
                        cartItems.map((item) => (
                            <Cartitem 
                                key={item.id} 
                                {...item} 
                                onPriceLoaded={handlePriceLoaded} // ارسال تابع به فرزند
                            />
                        ))
                    ) : (
                        <p className="text-right text-lg">سبد خرید شما خالی است.</p>
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 mt-10 shadow-lg">
                        <p className="text-right text-lg mb-2">
                            قیمت کل: <span className="font-bold">{totalPrice.toLocaleString()} تومان</span>
                        </p>
                        <p className="text-right text-lg mb-2">
                            تخفیف شما (۱۰٪): <span className="font-bold text-green-400">{discount.toLocaleString()} تومان</span>
                        </p>
                        <p className="text-right text-lg">
                            قیمت نهایی: <span className="font-bold text-purple-400">{finalPrice.toLocaleString()} تومان</span>
                        </p>
                    </div>
                )}

                <div className="text-right mt-4">
                    <Button variant="seccess" className="px-6 py-2 text-lg" disabled={cartItems.length === 0}>
                        ثبت سفارش
                    </Button>
                </div>
            </Container>
        </div>
    );
}

export default Cart;
