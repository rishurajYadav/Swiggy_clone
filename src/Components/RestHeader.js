import { useSelector } from "react-redux";
import { Link } from "react-router"; // ✅ Correct import
import {FiSearch,FiPercent,FiHelpCircle,FiUser,FiShoppingCart,FiBriefcase,} from "react-icons/fi";

export default function RestHeader() {
  const counter = useSelector((state) => state.cartslice.count);

  return (
    <header className="w-full shadow-md bg-gray-50">
      <div className="container mx-auto px-8 py-4 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center gap-4">
          <img
            src="https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ed/31/f3/ed31f30b-71c9-8ba2-95ad-0dd0d66a2701/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/434x0w.webp"
            alt="Swiggy Logo"
            className="w-12 h-12 rounded-xl"
          />
          <p className="text-lg font-bold text-gray-700">Other</p>
        </div>

        {/* Middle: Nav Links */}
        <nav>
          <ul className="flex items-center gap-10 text-lg font-semibold text-gray-700">
            {/* External links */}
            <li>
              <a
                href="https://www.swiggy.com/corporate/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 cursor-pointer hover:text-orange-600">
                <FiBriefcase className="text-xl" />
                Swiggy Corporate
              </a>
            </li>

            <li>
              <a
                href="https://www.swiggy.com/offers-near-me"
                target="_blank"
                className="flex items-center gap-2 cursor-pointer hover:text-orange-600">
                <FiPercent className="text-xl" />
                Offer
              </a>
            </li>

            <li>
              <a
                href="https://www.swiggy.com/support"
                target="_blank"
                className="flex items-center gap-2 cursor-pointer hover:text-orange-600">
                <FiHelpCircle className="text-xl" />
                Help
              </a>
            </li>

            {/* Internal links */}
            <li>
              <Link
                to="/search"
                className="flex items-center gap-2 cursor-pointer hover:text-orange-600">
                <FiSearch className="text-xl" />
                Search
              </Link>
            </li>

            <li>
              <Link
                to="/signin"
                className="flex items-center gap-2 cursor-pointer hover:text-orange-600">
                <FiUser className="text-xl" />
                Sign In
              </Link>
            </li>

            <li>

              <Link
                to="/Checkout"
                className="flex items-center gap-2 cursor-pointer hover:text-orange-600">
                <FiShoppingCart className="text-xl" />
                Cart {`(${counter})`}
              </Link>

            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
