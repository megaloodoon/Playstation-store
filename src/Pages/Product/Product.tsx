

import { useParams } from 'react-router-dom';
import Container from '../../Components/container/Container';
import Button from '../../Components/Button/Button';
import { useEffect, useState } from 'react';
import { getProduct } from '../../services/api';
import { Products } from '../../Types/server';
import { useShoppingcartContext } from '../../context/ShoppingCartContextDef';

function Product() {
    const params = useParams<{ id: string }>();
    const [product, setProduct] = useState<Products>()
    const { getProductQty, handleDecreaseProductQty, handleRemoveProducrt, handleIncreaseProductQty, cartItems } = useShoppingcartContext();

    useEffect(() => {
        getProduct(params.id as string).then((data) => {
            setProduct(data)

        });
    }, [params.id])

    console.log(cartItems);


    return (
        <div className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-900 to-black text-white p-6">
            <Container>
                <div className="shadow-lg mt-6 grid grid-cols-12 bg-gray-900 rounded-2xl overflow-hidden">
                    <div className="h-120 col-span-10 p-6">
                        <h2 className="text-right text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 drop-shadow-lg">
                            {product?.title}
                        </h2>
                        <p className="text-right text-gray-300 leading-relaxed mt-4">{product?.description} </p>

                        <p className="text-right text-lg font-semibold text-blue-400 mt-4"> {product?.price}$</p>
                    </div>

                    <div className="bg-gray-800 col-span-2 p-4 flex flex-col items-center justify-center rounded-r-2xl">
                        <img className="rounded-lg shadow-lg transition-transform transform hover:scale-105"
                            src={product?.image}
                            alt="Canon EOS R50" />

                        {
                            getProductQty(parseInt(params.id as string)) === 0 ?
                                <Button onClick={() => handleIncreaseProductQty(parseInt(params.id as string))}
                                    className="mt-4 font-bold py-2 px-4 rounded-lg shadow-lg transition-all hover:cursor-pointer" variant="primary">
                                    Add To ShopList
                                </Button>
                                :
                                <>
                                    <div className='grid grid-cols-3 '>
                                        <Button onClick={() => handleIncreaseProductQty(parseInt(params.id as string))}
                                            className="mt-2 w-full hover:cursor-pointer" variant="primary">
                                            +
                                        </Button>

                                        <span className='flex justify-center items-center'>{getProductQty(parseInt(params.id as string))}</span>

                                        <Button onClick={() => handleDecreaseProductQty(parseInt(params.id as string))}
                                            className="mt-2 w-full hover:cursor-pointer" variant="primary">
                                            -
                                        </Button>
                                    </div>
                                    <Button onClick={() => handleRemoveProducrt(parseInt(params.id as string))}
                                        className="mt-4 font-bold py-2 px-4 rounded-lg shadow-lg transition-all hover:cursor-pointer" variant="danger">
                                        Remove
                                    </Button>
                                </>
                        }
                    </div>
                </div>
            </Container >
        </div >
    );
}

export default Product;
