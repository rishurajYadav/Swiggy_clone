import { useEffect, useState } from "react";
import sampleData from "../Utils/SwiggyData.json"; 
import RestCard from "./RestCard";
import Shimmer from "./Shimmer";


export default function Restaurant() {
  const [RestData, setRestData] = useState([]);

  useEffect(() => {
   setTimeout(() => {
    const restaurants =
      sampleData?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
    setRestData(restaurants);
  }, 2000); // 2 sec delay to show shimmer
}, []);

        if (RestData.length === 0) return <Shimmer />;

        

  return (
    <div className="flex flex-wrap w-[80%] mx-auto mt-20">
      {
        RestData.map((restInfo) => <RestCard key={restInfo.info.id} restInfo={restInfo}></RestCard>)
      }
    </div>
  );
}
