import { useState } from "react";
import { useParams } from "react-router"
import { FaSearch } from "react-icons/fa";



export default function SearchFood(){
    const {id} = useParams();
    const [food, setfood] = useState("");

    return(
        <>
        <div className="w-[70%] mx-auto mt-10 relative">
            <input className="bg-gray-200 text-2xl w-full pl-10 py-3 rounded-2xl border-b-2" placeholder="Search here" onChange={(e)=>setfood(e.target.value)} >
            
            </input>
             <FaSearch className="absolute top-5 right-7  text-gray-500 cursor-pointer" />
        </div>

        </>
    )
}