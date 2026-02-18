// NotFound.js
import { Link } from "react-router-dom";
import logo from '../assets/4042.png';

export default function NotFound() {
    return (
        <div className="flex justify-center h-screen bg-gray-100 bg-[url(../assets/4043.png)] bg-bottom bg-no-repeat bg-cover" >
            {/*<img src={logo} className="absolute w-screen h-screen"  alt="ff"/>*/}
            <div className="text-center">
                <h1 className="text-6xl font-bold text-red-500 mb-4">404</h1>
                <p className="text-xl text-gray-700 mb-4">صفحه‌ای که دنبالش هستی پیدا نشد!</p>
                <Link
                    to="/"
                    className="text-white bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition duration-300"
                >
                    بازگشت به صفحه اصلی
                </Link>
            </div>
        </div>
    );
}
