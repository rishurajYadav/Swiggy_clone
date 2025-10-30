
// frist div: Swiggy logo & buttons
// second div : frist div-> order Food and grocery Paragraph and inside , second Div -> Input Field
import { Link } from "react-router"
export default function(){
    return(
        <>
        <header  className="bg-[#ff5500] font-serif">
            <div className="flex justify-between container mx-auto py-8">
                <img className="h-12 w-40" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"></img>
               
                <div className=" text-white text-base font-bold flex gap-10 items-center">
                    <a target="blank" href="https://www.swiggy.com/corporate/">Swiggy Corporate </a>
                    <a target="blank" href="https://partner.swiggy.com/login#/swiggy">Partner With us</a>
                    <a className="border border-white py-3 px-4 rounded-2xl" target="blank" href="#">Get The App</a>
                    <a className="bg-black text-white py-3 px-7 border border-black rounded-2xl "target="blank" href="#">SignUp</a>
                </div>
                
            </div>

            <div className="pt-16 pb-8 relative"> 
                <img className=" h-110 w-60 absolute top-0 left-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>
                <img className="h-110 w-60 absolute top-0 right-0"src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>
                <div className="max-w-[60%] text-5xl text-white text-center container mx-auto">
                    Order food & groceries. Discover best restaurants. Swiggy it!
                </div>
                <div className="max-w-[60%] container mx-auto flex gap-5 mt-10">
                    <input className=" bg-white w-[40%] py-4 px-6 text-xl rounded-2xl" placeholder="Delhi Mumbai"></input>
                    <input className="bg-white w-[55%] py-4 px-6 text-xl rounded-2xl" placeholder="Search for Resturant items or more "></input>
                </div>
            </div>

            <div className="w-[80%] container mx-auto flex">

                <Link to= "/restaurant">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"></img>
                </Link>

                <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"></img>
                </a>

                <a href="https://www.swiggy.com/dineout">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"></img>
                </a>

                <a href="https://www.swiggy.com/restaurants">
                    <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"></img>
                </a>
            </div>
        </header>
        </>
    )
}