


import { useEffect, useState } from 'react';
import Prodoucts from '../../Components/ProdouctItem/Prodoucts'
import Container from '../../Components/container/Container'
import { Link } from 'react-router-dom'
import { getProducts } from '../../services/api';
import { Products } from '../../Types/server';

function Store() {
  const [products, setProducts] = useState<Products[]>([])

  useEffect(() => {
    getProducts().then((result) => {
      setProducts(result);
    });
  }, []);


  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-900 to-black text-white p-6">
      <Container>
        <h1 className="text-right mt-5 text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 drop-shadow-lg">
          جدیدترین محصولات
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
          {products.map((item) => (
            <Link key={item.id}
              to={`/product/${item.id}`}
            >

              <Prodoucts {...item}/>
           
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Store;
