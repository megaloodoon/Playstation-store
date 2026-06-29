import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/Home";
import Store from "./Pages/Store/Store"; // مطمئن شوید فایل دقیقاً همین است
import Layout from "./Components/Layout/Layout";
import Product from "./Pages/Product/Product";
import Cart from "./Pages/cart/Cart";
import { useShoppingcartContext } from "./context/ShoppingCartContextDef"; // حذف کردیم
import PrivetRoute from "./Components/PrivetRoute/PrivetRoute";
import Login from "./Pages/Login/Login";

export default function App() {
  const { isLogin } = useShoppingcartContext();

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/store" element={<Store />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/login" element={isLogin ? <Navigate to="/" /> : <Login />} />
        <Route element={<PrivetRoute />}>
          <Route path="/cart" element={<Cart />} />
        </Route>
      </Routes>
    </Layout>
  );
}
