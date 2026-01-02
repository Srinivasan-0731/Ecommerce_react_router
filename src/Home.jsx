import { useNavigate } from "react-router-dom";
import { IoEyeSharp } from "react-icons/io5";

import Navbar from "./Navbar";

const Home = ({
  apiRecieve,
//   setApiReceive,
  cartValue,
  setCartValue,
  cartAdded,
  warn,
}) => {
  const navigate = useNavigate();
  return (
    <>
      <div className="sticky top-0 z-50 opacity-100">
        <Navbar
          cartLength={cartValue.length}
          cartValue={cartValue}
          warn={warn}
        />
      </div>
      <div className="flex justify-center items-center ">
        <div className="grid grid-cols-4 mx-10 max-md:grid-cols-1 max-lg:grid-cols-2 max-xl:grid-cols-3  ">
          {apiRecieve?.map((item) => (
            <div
              key={item.id}
              className="border-2 rounded-md border-[#4d5aa3] m-2  flex flex-col items-center justify-center p-4 bg-white shadow-md "
            >
              <img src={item.image} alt={item.title} className="w-40 h-40" />
              <h2 className=" font-extrabold text-xl text-center">
                {item.title}
              </h2>
              <p className="text-xl font-semibold mx-3">${item.price}</p>
              <div className="flex justify-center items-center gap-10  max-md:gap-3">
                <button
                  className="bg-amber-300 text-black px-6 py-2 mt-5 rounded-md cursor-pointer max-md:px-5  transition transform hover:scale-95 motion-reduce:transition-none motion-reduce:hover:transform-none ... hover:bg-amber-500"
                  onClick={() => {
                    cartAdded(item);
                  }}
                >
                  Add cart
                </button>

                <div
                  className=" text-black px-6 py-2 text-4xl cursor-pointer transition transform hover:scale-95 motion-reduce:transition-none motion-reduce:hover:transform-none  "
                  onClick={() => {
                    navigate(`/products/${item.id}`);
                  }}
                >
                  <IoEyeSharp className="border p-2 mt-5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;