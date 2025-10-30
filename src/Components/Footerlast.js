import React from "react";
import { FaLinkedin, FaInstagram, FaFacebook, FaPinterest } from "react-icons/fa";

export default function Footerlast() {
  const companyLinks = [
    { name: "About Us", url: "https://www.swiggy.com/corporate/" },
    { name: "Swiggy Corporate", url: "https://www.swiggy.com/corporate/" },
    { name: "Careers", url: "https://careers.swiggy.com/#/" },
    { name: "Team", url: "https://www.swiggy.com/team" },
    { name: "Swiggy One", url: "https://www.swiggy.com/swiggy-one" },
    { name: "Swiggy Instamart", url: "https://www.swiggy.com/instamart" },
    { name: "Swiggy Dineout", url: "https://www.swiggy.com/dineout" },
    { name: "Minis", url: "https://www.swiggy.com/minis" },
    { name: "Pyng", url: "https://www.swiggy.com/pyng" },
    { name: "Contact us", url: "https://www.swiggy.com/contact" }
  ];

  const helpLinks = [
    { name: "Help & Support", url: "https://www.swiggy.com/support" },
    { name: "Partner with us", url: "https://partner.swiggy.com" },
    { name: "Ride with us", url: "https://ride.swiggy.com" }
  ];

  const legalLinks = [
    { name: "Terms & Conditions", url: "https://www.swiggy.com/terms-and-conditions" },
    { name: "Cookie Policy", url: "https://www.swiggy.com/cookie-policy" },
    { name: "Privacy Policy", url: "https://www.swiggy.com/privacy-policy" }
  ];

  const cities = [
    { name: "Bangalore", url: "https://www.swiggy.com/city/bangalore" },
    { name: "Gurgaon", url: "https://www.swiggy.com/city/gurgaon" },
    { name: "Hyderabad", url: "https://www.swiggy.com/city/hyderabad" },
    { name: "Delhi", url: "https://www.swiggy.com/city/delhi" },
    { name: "Mumbai", url: "https://www.swiggy.com/city/mumbai" },
    { name: "Pune", url: "https://www.swiggy.com/city/pune" }
  ];

  const lifeLinks = [
    { name: "Life at Swiggy", url: "https://careers.swiggy.com/life-at-swiggy" },
    { name: "Explore with Swiggy", url: "https://explore.swiggy.com" },
    { name: "Swiggy News", url: "https://newsroom.swiggy.com" },
    { name: "Snackables", url: "https://snackables.swiggy.com" }
  ];

  const socialLinks = [
    { icon: <FaLinkedin size={28} />, url: "https://linkedin.com/company/swiggy-in" },
    { icon: <FaInstagram size={28} />, url: "https://instagram.com/swiggyindia" },
    { icon: <FaFacebook size={28} />, url: "https://facebook.com/swiggy.in" },
    { icon: <FaPinterest size={28} />, url: "https://pinterest.com/swiggy" }
  ];

  return (
    <div className="bg-gray-100">
            <hr className="border-t-2  border-black  w-[75%] mx-auto mt-20" />
      <div className="w-[75%] mx-auto p-6 flex justify-between text-l gap-6 mt-10 py-8">


        <div className="mt-5 pr-20">
        <img src="https://media-assets.swiggy.com/portal/testing/seo-home/Group.svg"></img>
        <p>© 2025 Swiggy Limited</p>
        </div>
        {/* Company */}
        <div className="space-y-3">
          <h3 className="font-bold mb-2 text-l">Company</h3>
          {companyLinks.map((item, i) => (
            <a key={i} href={item.url} target="_blank" rel="noopener noreferrer"
              className="block text-gray-700 hover:text-orange-600">
              {item.name}
            </a>
          ))}
        </div>

        {/* Legal + Help */}
        <div className="flex flex-col space-y-6">
          <div className="space-y-4">
            <h3 className="font-bold mb-2">Legal</h3>
            {legalLinks.map((item, i) => (
              <a key={i} href={item.url} target="_blank" rel="noopener noreferrer"
                className="block text-gray-700 hover:text-orange-600">
                {item.name}
              </a>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="font-bold mb-2 mt-6">Help & Support</h3>
            {helpLinks.map((item, i) => (
              <a key={i} href={item.url} target="_blank" rel="noopener noreferrer"
                className="block text-gray-700 hover:text-orange-600">
                {item.name}
              </a>
            ))}
          </div>
        </div>

        {/* Cities */}
        <div className="space-y-4">
          <h3 className="font-bold mb-2">Available in</h3>
          {cities.map((item, i) => (
            <a key={i} href={item.url} target="_blank" rel="noopener noreferrer"
              className="block text-gray-700 hover:text-orange-600">
              {item.name}
            </a>
          ))}
        </div>

        {/* Life + Social */}
        <div className="space-y-4">
          <h3 className="font-bold mb-2">Life at Swiggy</h3>
          {lifeLinks.map((item, i) => (
            <a key={i} href={item.url} target="_blank" rel="noopener noreferrer"
              className="block text-gray-700 hover:text-orange-600">
              {item.name}
            </a>
          ))}

          <h3 className="font-bold mb-2 mt-10">Social Links</h3>
          <div className="flex space-x-4">
            {socialLinks.map((item, i) => (
              <a key={i} href={item.url} target="_blank" rel="noopener noreferrer"
                className="text-gray-700 hover:text-orange-600">
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
        <hr className="border-t-2  border-black  w-[75%] mx-auto mt-20" />
      <div className=" w-[70%] flex justify-evenly text-2xl font-bold text-gray-800 mx-auto my-8">
        <p> For Better Experience Download the Swiggy App Now</p>
        <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-AppStore_lg30tv" className="mx-5" >
        {/* <a href="https://apps.apple.com/in/app/swiggy-food-instamart-dineout/id989540920?referrer=utm_source%3Dswiggy%26utm_medium%3Dhomepage"></a> */}
        </img>
        <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-GooglePlay_1_zixjxl"></img>
      </div>
    </div>
  );
}
