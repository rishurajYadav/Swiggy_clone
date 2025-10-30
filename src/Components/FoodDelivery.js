import { useState } from "react";

export default function FoodDelivery() {
  const [showAll, setShowAll] = useState(false);

  // List of 20 cities
  const cities = [
    "Bangalore",
    "Mumbai",
    "Delhi",
    "Hyderabad",
    "Chennai",
    "Pune",
    "Kolkata",
    "Ahmedabad",
    "Jaipur",
    "Lucknow",
    "Surat",
    "Kanpur",
    "Nagpur",
    "Indore",
    "Bhopal",
    "Patna",
    "Coimbatore",
    "Visakhapatnam",
    "Chandigarh",
    "Guwahati",
  ];

  // Prepare items with URLs
  const items = cities.map((city, i) => ({
    id: i + 1,
    name: city,
    url: `https://www.swiggy.com/city/${city.toLowerCase()}`,
  }));

  // Show only 12 items if collapsed
  const visibleItems = showAll ? items : items.slice(0, 12);

  return (
    <div className="w-[70%] mx-auto text-center">
      <div className="grid grid-cols-4 gap-4">
        {visibleItems.map((item, index) => {
          const isLastBox = index === visibleItems.length - 1;

          if (isLastBox) {
            return (
              <a
                key={item.id}
                href={item.url}
                onClick={(e) => {
                  e.preventDefault(); // prevent navigation
                  setShowAll(!showAll);
                }}
                className="px-2 border rounded-2xl py-4 mt-3 flex items-center justify-center cursor-pointer bg-gray-100 hover:bg-gray-200"
              >
                {/* Both "Show More" and "Show Less" have orange text */}
                <span className="text-orange-600 font-semibold">
                  {showAll ? "Show Less" : "Show More"}
                </span>
              </a>
            );
          }

          return (
            <a
              key={item.id}
              href={item.url}
              className="px-2 border rounded-2xl py-4 mt-3 block hover:bg-gray-100 transition "
            >
              {`Order food online in ${item.name}`}
            </a>
          );
        })}
      </div>
    </div>
  );
}
