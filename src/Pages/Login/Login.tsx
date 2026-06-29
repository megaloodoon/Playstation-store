
// import Container from '../../Components/container/Container';
// import Button from '../../Components/Button/Button';
// import { useShoppingcartContext } from '../../context/ShoppingCartContext';


// function Login() {

//     const { handleLogin } = useShoppingcartContext()

//     return (
//         <div className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-900 to-black flex items-center justify-center p-6 text-white">
//             <Container>
//                 <div className="max-w-md mx-auto bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-8 space-y-6 border border-white/20">
//                     <h2 className="text-center text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
//                         ورود به حساب
//                     </h2>

//                     <div className="space-y-4">
//                         <input
//                             type="text"
//                             placeholder="نام کاربری"
//                             className="w-full px-4 py-3 rounded-lg bg-white/20 placeholder-white text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-400"
//                         />
//                         <input
//                             type="password"
//                             placeholder="رمز عبور"
//                             className="w-full px-4 py-3 rounded-lg bg-white/20 placeholder-white text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-400"
//                         />
//                         <Button  onClick={handleLogin } className="w-full py-3 text-lg cursor-pointer" variant="seccess" >
//                             ورود
//                         </Button>
//                     </div>
//                 </div>
//             </Container>
//         </div>
//     );
// }

// export default Login;


import Container from '../../Components/container/Container';
import Button from '../../Components/Button/Button';
import { useShoppingcartContext } from '../../context/ShoppingCartContextDef';
import React, { useState } from 'react';

function Login() {

  const { handleLogin } = useShoppingcartContext(); // ✅ اینجا درست شد

  const [user, setUser] = useState({
    username: "",
    password: "",
  })
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser({
      ...user, [name]: value,
    });
  };



  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-900 via-purple-900 to-black flex items-center justify-center p-6 text-white">
      <Container>
        <div className="max-w-md mx-auto bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-8 space-y-6 border border-white/20">
          <h2 className="text-center text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 drop-shadow-md">
            ورود به حساب
          </h2>

          <div className="space-y-4">
            <input
              onChange={handleChange}
              type="text"
              placeholder="نام کاربری"
              name='username'
              value={user.username}
              className="w-full px-4 py-3 rounded-lg bg-white/20 placeholder-white text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <input
              onChange={handleChange}
              type="password"
              placeholder="رمز عبور"
              name='password'
              value={user.password}
              className="w-full px-4 py-3 rounded-lg bg-white/20 placeholder-white text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <Button className="w-full py-3 text-lg cursor-pointer" variant="seccess" onClick={() => handleLogin(
              user.username,
              user.password)}>
              ورود
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Login;
