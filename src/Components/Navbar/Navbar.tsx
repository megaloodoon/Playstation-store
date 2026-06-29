
import { Link } from 'react-router-dom'
import Container from '../container/Container'
import { useShoppingcartContext } from '../../context/ShoppingCartContextDef';
import Button from '../Button/Button';

function Navbar() {
  const { cartQty, handleLogOut, isLogin } = useShoppingcartContext();


  return (
    <div className='h-14 border-b shadow flex items-center bg-gray-900 text-white'>

      <Container>
        <div className='flex justify-between flex-row-reverse  '>
          <ul className='flex flex-row-reverse'>
            <li className='ml-4 hover:text-blue-400 transition-colors'><Link to="/" >خانه</Link></li>
            <li className='ml-4 hover:text-blue-400 transition-colors'><Link to="/store" >فروشگاه</Link></li>
          </ul>


          <div className="relative flex gap-2 items-center">
            {!isLogin && (
              <Link to="/login">
                <Button className="cursor-pointer m-0.5 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all">
                  ورود به حساب
                </Button>
              </Link>
            )}

            {isLogin && (
              <Button
                onClick={handleLogOut}
                className="cursor-pointer bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all"
              >
                LogOut
              </Button>
            )}

            <Link to="/cart">
              <Button className="cursor-pointer m-0.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all">
                Shop List
              </Button>
            </Link>

            {Number(cartQty) > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">
                {String(cartQty)}
              </span>
            )}
          </div>


        </div>
      </Container>
    </div>
  );
}

export default Navbar

