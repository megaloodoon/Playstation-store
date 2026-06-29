import { Link } from 'react-router-dom'
import Container from '../../Components/container/Container'
import Button from '../../Components/Button/Button'


function Home() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat text-white"
      style={{ backgroundImage: "url('/assets/ps5-bg.jpg')" }}
    >
      {/* لایه‌ی شفاف با background semi-transparent واقعی */}
      <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: "rgba(0, 0, 0, 0.6)" }}>
        <Container>
          <div className="text-center space-y-8 py-20 px-4">

            <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight drop-shadow-xl">
              دنیای <span className="text-blue-400">پلی‌استیشن</span> در دستان تو!
            </h1>

            <p className="text-xl sm:text-2xl text-gray-300 max-w-2xl mx-auto">
              همه چیز از کنسول و کنترلر گرفته تا بازی‌های روز دنیا با بهترین قیمت و کیفیت.
            </p>

            <Link to="/store">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 text-lg rounded-xl shadow-lg transition-all">
                ورود به فروشگاه
              </Button>
            </Link>

          </div>
        </Container>
      </div>
    </div>

  )
}

export default Home
