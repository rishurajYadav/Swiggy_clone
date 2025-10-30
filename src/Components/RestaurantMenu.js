
// import { Link, useParams } from "react-router";
// import { useState, useEffect } from "react";
// import MenuCard from "./MenuCard";

// export default function RestaurantMenu() {
//   const { id } = useParams();
//   const [foodSelect, setFoodSelect] = useState(""); // "" = all
//   const [restData, setRestData] = useState([]);

//   useEffect(() => {
//     async function fetchMenu() {
//       try {
//         const response = await fetch(
//           `https://cors-anywhere.herokuapp.com/https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.99740&lng=79.00110&restaurantId=${id}`
//         );

//         if (!response.ok) throw new Error("Failed to fetch menu");

//         const data = await response.json();

//         const tempData =
//           data?.data?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

//         const filterData = tempData.filter((items) => items?.card?.card?.itemCards);

//         setRestData(filterData);
//       } catch (error) {
//         console.error("Error fetching menu:", error);
//       }
//     }

//     fetchMenu();
//   }, [id]);

//   return (
//     <div className="w-[80%] mx-auto mt-20 mb-20">
//       {/* Search Link */}
//       <Link to={`/city/delhi/${id}/search`}>
//         <p className="w-full text-center bg-gray-200 rounded-4xl text-2xl py-4 mb-10">
//           Search for Dishes
//         </p>
//       </Link>

//       {/* Top Veg / Non-Veg Buttons */}
//       <div className="flex gap-4 mb-10">
//         <button
//           className={`text-2xl py-2 px-8 border rounded-2xl ${
//             foodSelect === "veg" ? "bg-green-600 text-white" : "bg-gray-300"
//           }`}
//           onClick={() => setFoodSelect(foodSelect === "veg" ? "" : "veg")}
//         >
//           Veg
//         </button>

//         <button
//           className={`text-2xl py-2 px-8 border rounded-2xl ${
//             foodSelect === "Nonveg" ? "bg-red-600 text-white" : "bg-gray-300"
//           }`}
//           onClick={() => setFoodSelect(foodSelect === "Nonveg" ? "" : "Nonveg")}
//         >
//           Non-Veg
//         </button>
//       </div>

//       {/* Menu Cards */}
//       <div className="space-y-6">
//         {restData.map((menuItems) => (
//           <MenuCard
//             key={menuItems?.card?.card?.title || Math.random()}
//             menuItems={menuItems?.card?.card}
//             Foodselect={foodSelect} // pass filter down
//           />
//         ))}
//       </div>
//     </div>
//   );
// }


import { Link, useParams } from "react-router";
import { useState, useEffect } from "react";
import MenuCard from "./MenuCard";
import SwiggyMenu from "../Utils/SwiggyMenu.json"; // ✅ correct path

export default function RestaurantMenu() {
  const { id } = useParams();
  const [select, setSelect] = useState("");
  const [restData, setRestData] = useState([]);

  useEffect(() => {
    try {
      const data = SwiggyMenu;

      const tempData =
        data?.data?.cards?.find((card) => card.groupedCard)
          ?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

      const filterData = tempData.filter(
        (items) => items?.card?.card?.itemCards
      );

      setRestData(filterData);
      console.log("Local JSON Menu:", filterData);
    } catch (error) {
      console.error("Error loading menu:", error);
    }
  }, [id]);

  return (
    <div className="w-[80%] mx-auto mt-20 mb-20">
      <Link to={`/city/delhi/${id}/search`}>
        <p className="w-full text-center bg-gray-200 rounded-4xl text-2xl py-4 mb-10">
          Search for Dishes
        </p>
      </Link>

      <div className="flex gap-4 mb-10">
        <button
          className={`text-2xl py-2 px-8 border rounded-2xl ${
            select === "veg" ? "bg-green-600 text-white" : "bg-gray-300"
          }`}
          onClick={() => setSelect(select === "veg" ? "" : "veg")}
        >
          Veg
        </button>
        <button
          className={`text-2xl py-2 px-8 border rounded-2xl ${
            select === "Nonveg" ? "bg-red-600 text-white" : "bg-gray-300"
          }`}
          onClick={() => setSelect(select === "Nonveg" ? "" : "Nonveg")}
        >
          Non-Veg
        </button>
      </div>

      <div className="space-y-6">
        {restData.map((menuItems) => (
          <MenuCard
            key={menuItems?.card?.card?.title || Math.random()}
            menuItems={menuItems?.card?.card}
            Foodselect={select}
          />
        ))}
      </div>
    </div>
  );
}

