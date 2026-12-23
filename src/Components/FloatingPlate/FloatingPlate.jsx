import { FaPlateWheat } from "react-icons/fa6";
import { useLocation, useNavigate } from "react-router-dom";
import { usePlateStore } from "../Store/PlateStore";

const FloatingPlate = () => {
  const cart = usePlateStore((state) => state.cart);
  const navigate = useNavigate();
  // Tells us which page we're currently on
  const { pathname } = useLocation();

  // No need to show the button when you're already on the plate page
  if (pathname === "/plate") return null;

  return (
    <button
      type="button"
      aria-label="View my plate"
      // Go to the page instead of opening a modal
      onClick={() => navigate("/plate")}
      className="fixed bottom-10 xl:bottom-30 right-5 bg-amber-300 rounded-full p-4 cursor-pointer"
    >
      <FaPlateWheat className="text-4xl" />
      {cart.length > 0 && (
        <span className="bg-red-600 w-6 h-6 flex justify-center border-2 border-white absolute top-4 right-2 rounded-full items-center">
          {cart.length}
        </span>
      )}
    </button>
  );
};

export default FloatingPlate;