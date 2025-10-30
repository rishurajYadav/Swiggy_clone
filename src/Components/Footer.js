import { useState } from "react";
import { useLocation } from "react-router"; // important
import FoodDelivery from "./FoodDelivery";
import Grocerycity from "./Grocerycity";
import Footerlast from "./Footerlast";

export default function Footer() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/"; // only true on Home page

  return (
    <>

      {isHomePage && (
        <div>
          <img
            className="h-[100%] w-[100%]"
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/m/seo/App_download_banner.png"
            alt="App Banner"
          />
        </div>
      )}

      <div className="w-[70%] mx-auto my-10">
        <p className="font-black text-3xl mt-20 mx-auto">
          Cities with food delivery
        </p>
      </div>

      <FoodDelivery />
      <Grocerycity />
      <Footerlast />
    </>
  );
}
