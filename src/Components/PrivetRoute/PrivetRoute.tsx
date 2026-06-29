
import { Navigate, Outlet } from 'react-router-dom'
import { useShoppingcartContext } from '../../context/ShoppingCartContextDef'

function PrivetRoute() {
    const { isLogin } = useShoppingcartContext()

    return (

        <>
            {isLogin ? <Outlet /> : <Navigate to="/login" />}
        </>
    )
}

export default PrivetRoute
