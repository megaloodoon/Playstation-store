import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../Components/Button/Button';
import { getProduct } from '../../services/api';
import { Products } from '../../Types/server';
import { useShoppingcartContext } from '../../context/ShoppingCartContextDef';

interface ICartitem {
    qty: number;
    id: number | string; // اضافه کردن string برای هماهنگی با db.json
    onPriceLoaded: (id: number | string, price: number) => void; // تابع جدید برای ارسال قیمت به بالا
}

export default function Cartitem({ id, qty, onPriceLoaded }: ICartitem) {
    const [product, setProduct] = useState<Products>();

    const { handleIncreaseProductQty, handleDecreaseProductQty, handleRemoveProducrt } = useShoppingcartContext();

    useEffect(() => {
        getProduct(id).then((data) => {
            setProduct(data);
            // ارسال قیمت به کامپوننت والد به محض دریافت دیتا
            if (data && data.price) {
                onPriceLoaded(id, data.price);
            }
        });
    }, [id, onPriceLoaded]);

    return (
        <div className="flex flex-row-reverse mt-4 border-b pb-2 bg-gradient-to-r from-indigo-900 via-purple-900 to-black text-white p-6 ">
            <Link to={`/product/${id}`}>
                <img className="rounded-lg w-40 shadow-lg transition-transform transform hover:scale-105"
                    src={product?.image}
                    alt={product?.title} />
            </Link>

            <div className="mr-4">
                <h3 className="mr-4">{product?.title}</h3>
                <p className="text-emerald-400 font-bold">{product?.price} تومان</p> {/* نمایش قیمت تک آیتم */}
                <div className="mt-2">
                    <Button onClick={() => handleRemoveProducrt(id as number)} className="mr-2 cursor-pointer" variant="danger">Remove</Button>
                    <Button onClick={() => handleIncreaseProductQty(id as number)} variant="primary" className="cursor-pointer">+</Button>
                    <span className="mx-2">{qty}</span>
                    <Button onClick={() => handleDecreaseProductQty(id as number)} variant="primary" className="cursor-pointer" >-</Button>
                </div>
            </div>
        </div>
    );
}
