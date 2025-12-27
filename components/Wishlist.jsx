import { useWishlist } from "../context/WishlistContext";
import { FaTrash } from "react-icons/fa6";

const Wishlist = () => {
  const { wl, addToWishlist, removeFromWishlist, clearWishlist } =
    useWishlist();

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Your Wishlist</h2>
      {wl.length === 0 ? (
        <p className="text-gray-500">Your wishlist is empty!</p>
      ) : (
        <>
          <div className="mb-4 space-y-4">
            {wl.map((item) => (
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
                <button
                  className="text-red-500 hover:text-red-700"
                  onClick={() => removeFromWishlist(item._id)}
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>
          <div className="border-t pt-4">
            <button
              onClick={clearWishlist}
              className="mt-4 flex gap-4 flex-1 bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600"
            >
              Clear Wishlist
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Wishlist;
