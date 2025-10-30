import { useState } from "react";

export default function Grocerycity() {
  const [showAll, setShowAll] = useState(false);

  // List of 20 Indian cities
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

  // Prepare items with Instamart URLs
  const items = cities.map((city, i) => ({
    id: i + 1,
    name: city,
    url: `https://www.swiggy.com/instamart/city/${city.toLowerCase()}`,
  }));

  // Show only 12 items if collapsed
  const visibleItems = showAll ? items : items.slice(0, 12);

  return (
    <div className="w-[70%] mx-auto ">
      {/* Heading with margin-top */}
      <h2 className="text-3xl font-bold mt-20 mb-8">
        Cities with Grocery Delivery
      </h2>

      <div className="grid grid-cols-4 gap-4">
        {visibleItems.map((item, index) => {
          const isLastBox = index === visibleItems.length - 1;

          if (isLastBox) {
            return (
              <a
                key={item.id}
                href={item.url}
                onClick={(e) => {
                  e.preventDefault();
                  setShowAll(!showAll);
                }}
                className="px-4 border rounded-2xl py-4 mt-3 flex items-center justify-center cursor-pointer bg-gray-100 hover:bg-gray-200"
              >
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
              className="px-4 border rounded-2xl py-4 mt-3 block hover:bg-gray-100 transition"
            >
              {`Order groceries online in ${item.name}`}
            </a>
          );
        })}
      </div>
    </div>
  );
}
