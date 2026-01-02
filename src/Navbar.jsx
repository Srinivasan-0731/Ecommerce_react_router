
import { Link } from "react-router-dom";

const Navbar = ({ cartLength }) => {
  return (
    <div className="flex justify-between items-center mb-5 p-8 pr-16 bg-white/90 shadow-lg border-gray-700 bg-opacity-65 max-md:gap-3  max-md:p-4 ">
      <div className="text-3xl pl-5 font-bold">
        Online Shoping
      </div>

      <div>
        <input type="text"
          placeholder="Search products..."
          className="bg-gray-300 p-3 rounded-xl focus:outline-none focus:ring-1 w-2xl" />
      </div>

      <Link to='/cart' className="relative bg-gray-300 rounded-full  p-2 cursor-pointer" >
        <img
          src="https://cdn-icons-png.flaticon.com/512/34/34568.png"
          alt="cart"
          className="w-6 h-6"
        />
        <span className="absolute -top-3 -right-2  bg-red-600 text-white rounded-full text-md font-semibold w-6 h-6 flex items-center justify-center">
           {cartLength}  
        </span>
      </Link>
    </div>
  );
};

export default Navbar;