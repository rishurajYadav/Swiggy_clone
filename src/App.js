import React from "react";
import ReactDOM from "react-dom/client";
import Home from "./Components/Home";
import Restaurant from "./Components/Restaurant";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import RestaurantMenu from "./Components/RestaurantMenu";
import SearchFood from "./Components/SearchFood";
import SecondryHome from "./Components/SecondryHome";
import { store } from "./Stored/Store";
import { Provider } from "react-redux";
import Checkout from "./Components/Checkout";
import Footer from "./Components/Footer";

// Create a wrapper to access location
function AppWrapper() {
  const location = useLocation();

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Checkout" element={<Checkout />} />
        <Route element={<SecondryHome />}>
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/restaurant/city/delhi/:id" element={<RestaurantMenu />} />
          <Route path="/city/delhi/:id/search" element={<SearchFood />} />
        </Route>
      </Routes>

      {/* Footer will render only if NOT on checkout page */}
      {location.pathname !== "/Checkout" && <Footer />}
    </>
  );
}

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppWrapper />
      </BrowserRouter>
    </Provider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
