import { useState } from "react";
import RestInfo from "./RestInfo";

export default function MenuCard({ menuItems, Foodselect }) {

  const[isOpen, setisOpen] = useState(true);
 

  if("categories" in menuItems){
    return(
      <div className="w-full">
        <p>{menuItems.title}</p>
        <div  className="font-bold text-2xl">
          {
            menuItems?.categories?.map((items)=> <MenuCard key={items?.title} menuItems={items}></MenuCard>)
          }
        </div>
      </div>
    )
  }

  if(!isOpen){
    return(
    <div className="w-full mb-6 ">
      <div className="flex justify-between w-full">
      <h2 className="font-bold text-3xl mb-4">{menuItems.title}</h2>
      <button className="text-3xl font-bold mr-20" onClick={()=>setisOpen(!isOpen)}>{isOpen?'⌃': '⌄'}</button>
      </div>
       <div className="h-5 bg-gray-200 mt-2 mb-2"></div>
    </div>
    )
  }

  if(Foodselect==='veg'){
    return(
       <div className="w-full mb-6 ">

      <div className="flex justify-between w-full">
        <h2 className="font-bold text-3xl mb-4">{menuItems.title}</h2>
      <button className="text-3xl font-bold mr-20" onClick={()=>setisOpen(!isOpen)}>{isOpen?'⌃': '⌄'}</button>
      </div>

      <div className="space-y-4">

        {
        menuItems?.itemCards?.filter((food)=> "isVeg" in food?.card?.info).map((items) => (<RestInfo key={items?.card?.info?.id} restData={items?.card?.info} />))
        }
      </div>

      <div className="h-5 bg-gray-200 mt-2 mb-2"></div>
    </div>
    )
  }

  if(Foodselect==='Nonveg'){
    return(
       <div className="w-full mb-6 ">

      <div className="flex justify-between w-full">
        <h2 className="font-bold text-3xl mb-4">{menuItems.title}</h2>
      <button className="text-3xl font-bold mr-20" onClick={()=>setisOpen(!isOpen)}>{isOpen?'⌃': '⌄'}</button>
      </div>

      <div className="space-y-4">

        {
        menuItems?.itemCards?.filter((food)=> !("isVeg" in food?.card?.info)).map((items) => (<RestInfo key={items?.card?.info?.id} restData={items?.card?.info} food={Foodselect} />))
        }
      </div>

      <div className="h-5 bg-gray-200 mt-2 mb-2"></div>
    </div>
    )
  }


  return (
    <div className="w-full mb-6 ">

      <div className="flex justify-between w-full">
        <h2 className="font-bold text-3xl mb-4">{menuItems.title}</h2>
      <button className="text-3xl font-bold mr-20" onClick={()=>setisOpen(!isOpen)}>{isOpen?'⌃': '⌄'}</button>
      </div>

      <div className="space-y-4">
        {menuItems?.itemCards?.map((items) => (
          <RestInfo key={items?.card?.info?.id} restData={items?.card?.info} />
        ))}
      </div>

      <div className="h-5 bg-gray-200 mt-2 mb-2"></div>
    </div>
  );
}



