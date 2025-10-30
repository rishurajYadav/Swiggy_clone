
import {imageGridCards} from "../Utils/FoodData"
import FoodCard from "./FoodCard"
export default function FoodOption(){
    return (
        <>

        <p className="font-bold text-2xl flex container mx-25 mt-25">Order our best food Options</p>
        <div className="w-[80%] container mx-auto flex flex-wrap mt-8">    
            {
                imageGridCards.map((foodData)=> <FoodCard  key={foodData.id} foodData={foodData}> </FoodCard>)
            }
        </div>
        </>
    ) 
}