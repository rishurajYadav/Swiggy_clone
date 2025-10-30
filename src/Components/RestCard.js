import sampleData from "../Utils/SwiggyData.json";
import { Link } from "react-router";
export default function RestCard({ restInfo }) {
  return (
    <Link to={"city/delhi/"+ restInfo?.info?.id}>
    <div className="p-2 max-w-[280px] mb-2 transform transition duration-100 hover:scale-95 ml-10">
      <img
        className="w-70 h-45 object-cover rounded-2xl"
        src={"https://media-assets.swiggy.com/swiggy/image/upload/" + restInfo?.info?.cloudinaryImageId}alt={restInfo?.info?.name}/>

        <div className="w-[92%] mx-auto mt-4">
          <div className="font-bold text-xl">{restInfo?.info?.name}</div>

          <div className=" flex gap-2 items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-green-500"
              fill="currentColor"
               viewBox="0 0 24 24"
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 
                  9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            <span className="text-lg">{restInfo?.info?.avgRating}</span>
            <span className="text-lg font-semibold">{restInfo?.info?.sla?.slaString}</span>
          </div>

          <div className="text-xl text-gray-600 mt-1 overflow-hidden h-7">{restInfo?.info?.cuisines.join(" ")}</div>
          <div className="text-xl text-gray-600 mt-1">{restInfo?.info?.areaName}</div>
        </div>
      <p></p>
    </div>
    </Link>
  );
}
