export default function DineCard({ RestData }) {
  return (
    <div className="max-w-sm flex-none">

      <a target = "_blank" href={RestData?.cta?.link}>
      <div className="relative">
        <img
          className="w-80 h-50 object-cover rounded-t-2xl"
          src={ "https://media-assets.swiggy.com/swiggy/image/upload/" + RestData?.info?.mediaFiles[0]?.url
          }
          alt={RestData?.info?.name}
        />

        {/* gradient first so it stays behind */}
        <div className="absolute bg-gradient-to-t from-black h-16 bottom-0 left-0 right-0 z-0"></div>

        <p className="absolute bottom-2 left-2 text-2xl text-white z-10">{RestData?.info?.name} </p>
        <p className="absolute bottom-2 right-2 text-2xl text-white z-10">{RestData?.info?.rating?.value}</p>

       
      </div>

         <div className="flex justify-between">
             <p className="text-l">{RestData?.info?.cuisines.join(".","1")}</p>
            <p>{RestData?.info?.costForTwo}</p>
            
        </div>

        <div className="flex justify-between">
          <p>{RestData?.info?.locality}</p>
          <p>{RestData?.info?.locationInfo?.distanceString}</p>
        </div>

     <div className="flex bg-green-600 px-3 text-white py-2 rounded-md font-bold">
  
          <img
            className="w-6 h-6"
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/dineout/rx-card/OFFER.png"
            alt="offer"
          />

  
          <h1 className="ml-3">
            {RestData?.info?.offerInfoV2?.otherOffers?.offers[0]?.header}
          </h1>

 
           <p className="ml-auto">+2 more</p>
      </div>


     <p className="bg-green-200 my-2 px-2 py-2 text-green rounded-md">{RestData?.info?.vendorOffer?.infos[0]?.description?.split('+')[1]}</p>


    </a>   
    </div>
  );
}
