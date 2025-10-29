export default function CheckoutModal({ receipt, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-xl w-80 text-center">
        <h2 className="text-xl font-bold text-indigo-600">Checkout Successful 🎉</h2>
        <p className="mt-4">Total: ₹{receipt.total}</p>
        <p className="text-sm text-gray-500 mt-2">Time: {receipt.timestamp}</p>
        <button
          onClick={onClose}
          className="mt-6 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Close
        </button>
      </div>
    </div>
  );
}
