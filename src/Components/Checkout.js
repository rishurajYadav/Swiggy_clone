



import { useSelector } from "react-redux";

import { FiHelpCircle } from "react-icons/fi"; // Feather icons



export default function Checkout() {
  const items = useSelector(state => state.cartslice.items);

  // Total quantity & price
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => {
    let itemPrice = (item.price || 0) / 1000; // divide by 1000
    if (item.addons && Array.isArray(item.addons)) {
      item.addons.forEach(group => {
        group.choices.forEach(choice => {
          itemPrice += (choice.price || 0) / 1000; // divide by 1000
        });
      });
    }
    return sum + itemPrice * item.quantity;
  }, 0);

  return (
   <>

    <div className="w-full h-16 bg-gray-50 shadow-md fixed top-0 left-0 z-50 flex items-center justify-between px-8">
      {/* Left: Logo + text */}
      <div className="flex items-center space-x-4">
        <img
          src="https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/ed/31/f3/ed31f30b-71c9-8ba2-95ad-0dd0d66a2701/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/434x0w.webp"
          alt="Logo"
          className="h-12 w-12 rounded-xl"
        />
        <p className="font-bold text-black text-lg">Secure Checkout</p>
      </div>

      {/* Right: Help */}
      <div className="flex items-center space-x-2 cursor-pointer text-gray-800">
        <FiHelpCircle size={24} />
        <span className="font-medium">Help</span>
      </div>
    </div>

    {/* <div className="p-6 mt-13">
      <h1 className="text-3xl font-bold mb-4">Checkout</h1>

      {items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          {items.map(item => {
            let itemPrice = (item.price || 0) / 1000;

            if (item.addons && Array.isArray(item.addons)) {
              item.addons.forEach(group => {
                group.choices.forEach(choice => {
                  itemPrice += (choice.price || 0) / 1000;
                });
              });
            }

            return (
              <div key={item.id} className="border p-4 rounded">
                <h2 className="text-2xl font-semibold">{item.name}</h2>
                <p>Category: {item.category}</p>
                <p>Price: ₹{Math.floor(itemPrice)}</p>
                <p>Quantity: {item.quantity}</p>
                <p>Subtotal: ₹{Math.floor(itemPrice * item.quantity)}</p>
              </div>
            );
          })}
        </div>
      )}

      {items.length > 0 && (
        <div className="mt-6 text-xl font-bold">
          <p>Total Quantity: {totalQuantity}</p>
          <p>Total Price: ₹{Math.floor(totalPrice)}</p>
        </div>
      )}
    </div> */}


    <div className="flex justify-center items-start min-h-screen bg-gray-100 pt-20">
  {/* Main checkout card */}
  <div className="bg-white shadow-lg rounded-xl w-full max-w-3xl p-6">
    <h1 className="text-3xl font-bold mb-6 text-center">Checkout</h1>

    {items.length === 0 ? (
      <p className="text-center text-gray-500 text-lg">Your cart is empty</p>
    ) : (
      <div className="space-y-4">
        {items.map(item => {
          let itemPrice = (item.price || 0) / 1000;

          if (item.addons && Array.isArray(item.addons)) {
            item.addons.forEach(group => {
              group.choices.forEach(choice => {
                itemPrice += (choice.price || 0) / 1000;
              });
            });
          }

          return (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 border rounded-lg shadow-sm bg-gray-50"
            >
              <div>
                <h2 className="text-2xl font-semibold">{item.name}</h2>
                <p className="text-gray-600">Category: {item.category}</p>
                <p className="text-gray-800 font-medium">Price: ₹{Math.floor(itemPrice)}</p>
                <p className="text-gray-800 font-medium">Quantity: {item.quantity}</p>
                <p className="text-gray-900 font-bold">Subtotal: ₹{Math.floor(itemPrice * item.quantity)}</p>
              </div>
            </div>
          );
        })}
      </div>
    )}

    {items.length > 0 && (
      <div className="mt-6 text-xl font-bold space-y-2">
        <p>Total Quantity: {totalQuantity}</p>
        <p>Total Price: ₹{Math.floor(totalPrice)}</p>
      </div>
    )}

    {/* Buttons */}
    <div className="mt-6 flex justify-end space-x-4">
      <button className="px-6 py-2 rounded-lg bg-gray-300 font-semibold hover:bg-green-500 transition-colors duration-300">
        Cancel
      </button>
      <button className="px-6 py-2 rounded-lg bg-gray-300 font-semibold hover:bg-green-500 transition-colors duration-300">
        Confirm Order
      </button>
    </div>
  </div>
</div>


    
    </>
  );
}

