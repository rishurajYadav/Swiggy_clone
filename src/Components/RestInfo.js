import { useState } from "react";
import {addItems, IncrementItems, DecrementItems } from "../Stored/CartSlicer"
import { useDispatch, useSelector } from "react-redux";

export default function RestInfo({ restData }) {
  // ✅ prefer price, fallback to defaultPrice
  const price = (restData.price || restData.defaultPrice) / 100;

   //const [Count, setCount] = useState(0);
   const dispatch = useDispatch();
   const items = useSelector(state=>state.cartslice.items);
   const element = items.find(item=>item.id===restData.id);
   const Count = element? element.quantity:0;

 function handleAdditems() {
  //setCount(1);
  dispatch(addItems({ id: restData.id, ...restData }));  // ✅ ensures id exists
}

function handleIncrementItems() {
 // setCount(Count + 1);
  dispatch(IncrementItems({ id: restData.id }));  // ✅ only pass id
}

function handleDecrementItems() {
  //setCount(Count - 1);
  dispatch(DecrementItems({ id: restData.id }));  // ✅ only pass id
}


  return (
    <>
    <div className="flex w-full justify-between  pb-4 mb-2">
      <div className="w-[70%]">
        <p className="font-semibold text-2xl text-gray-700 mb-1">{restData.name}</p>
        <p className="text-2xl">{"₹" + ("defaultPrice" in restData ? restData?.defaultPrice/100:restData?.price/100)}</p>
        <span className="text-green-700">{restData?.ratings?.aggregatedRating?.rating || "No Rating"}</span>
        <span>{" (" + (restData?.ratings?.aggregatedRating?.ratingCountV2 || "0") + ")"}</span>
        <p className="text-sm text-gray-600">{restData.description}</p>
      </div>

      <div className="w-[20%] relative">
        <img
          className="w-full h-36 object-cover rounded-3xl"
          src={"https://media-assets.swiggy.com/swiggy/image/upload/" + restData.imageId}
          alt={restData.name}
        />
        {
          Count===0?(<button className="absolute bottom-0 left-25 rounded-xl text-2xl text-green-600 px-3 py-2 bg-white shadow-md border border-white"
          onClick={()=> handleAdditems()}>ADD</button>):(
          <div className="absolute flex bottom-1 left-25 gap-3 text-2xl text-green-600 px-3 py-2 bg-white shadow-md border border-white rounded-2xl">
            <button onClick={()=> handleDecrementItems()}>-</button>
            <span>{Count}</span>
            <button onClick={()=> handleIncrementItems()}>+</button>
          </div>
        )
        }
        
      </div>
    </div>
    <hr className="mb-6 mt-2"></hr>
    </>
  );
}



