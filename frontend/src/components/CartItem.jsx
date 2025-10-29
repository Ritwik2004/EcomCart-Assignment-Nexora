export default function CartItem({ item, removeItem }) {
  return (
    <div className="flex justify-between items-center border-b py-2">
      <div>
        <h4 className="font-semibold">{item.Name}</h4>
        <p className="text-gray-500 text-sm">₹{item.price}</p>
      </div>
      <button
        onClick={() => removeItem(item._id)}
        className="text-red-500 hover:text-red-700 font-medium"
      >
        Remove
      </button>
    </div>
  );
}
