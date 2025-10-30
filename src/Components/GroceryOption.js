import {GroceryGridCards} from "../Utils/Grocery"
import GroceryCard from "./GroceryCard"

export default function GroceryOption(){
    return (
      <div className="mt-20 w-[80%] container mx-auto  "> 
        <h1 className="font-bold text-2xl">Top Grocery on Insta Mart</h1>
              <div className=" container mx-auto flex flex-nowrap overflow-x-auto gap-6">
      
                  {
                      GroceryGridCards.map((foodData)=> <GroceryCard  key={foodData.id} foodData={foodData}> </GroceryCard>)
                  }
              </div>
        </div>
    )
}