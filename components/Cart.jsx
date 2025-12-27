import { useCart } from "../context/CartContext";
import { FaTrash } from "react-icons/fa6";

const Cart = () => {
  const {
    cart,
    removeItemFromCart,
    clearCart,
    addItemToCart,
    removeSingleItem,
  } = useCart();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty!</p>
      ) : (
        <>
          <div className="mb-4 space-y-4">
            {cart.map((item) => (
              <div
                key={item._id}
                className="flex items-center justify-between border-b pb-2"
              >
                <div>
                  <p className="text-md font-medium">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    ${item.price} x {item.quantity}
                  </p>
                </div>
                <div className="flex justify-center items-center gap-x-2">
                  <div className="flex justify-between items-center w-20 h-7 rounded-md border border-gray-300">
                    <button
                      className="border-r border-r-gray-300 w-full text-xl leading-7"
                      onClick={() => {
                        removeSingleItem(item._id);
                      }}
                    >
                      -
                    </button>
                    <span className="w-full text-center">{item.quantity}</span>
                    <button
                      className="border-l border-l-gray-300 w-full text-xl leading-7"
                      onClick={() => {
                        addItemToCart(item);
                      }}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="text-red-500 hover:text-red-700"
                    onClick={() => removeItemFromCart(item._id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t pt-4">
            <p className="text-lg font-semibold">
              Total:{" "}
              <span className="text-green-700">${totalPrice.toFixed(2)}</span>
            </p>
            <div className="mt-4 flex gap-4">
              <button
                onClick={clearCart}
                className="flex-1 bg-red-500 text-white py-2 rounded-md hover:bg-red-600"
              >
                Clear Cart
              </button>
              <button className="flex-1 bg-green-700 text-white py-2 rounded-md hover:bg-green-800">
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
