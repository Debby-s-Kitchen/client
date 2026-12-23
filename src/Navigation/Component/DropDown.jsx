import { useState } from "react";
import { FiChevronDown, FiPackage, FiHelpCircle, FiLogOut } from "react-icons/fi";
import { useAuth } from "../../AuthContext/useAuth";

const DropDown = () => { 
const [isOpen, setIsOpen] = useState(false);
const itemStyle =
    "flex w-full items-center gap-3 px-4 py-2 text-left hover:bg-gray-100 cursor-pointer";
const handleSignOut = useAuth().handleSignOut



  return (
    <div className="relative  hidden md:block">
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Account menu"
        className="text-xl text-white cursor-pointer"
      >
        
        <FiChevronDown className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      
      {isOpen && (
        <div className="absolute right-0 mt-2 w-44 rounded-lg bg-white py-2 text-sm text-gray-800 shadow-lg z-50">
          <ul>
            <li>
              <button type="button"
               className={itemStyle}
               
               >
                <FiPackage /> My Orders
              </button>
            </li>
            <li>
              <button type="button" className={itemStyle}>
                <FiHelpCircle /> Support
              </button>
            </li>
            <li className="border-t border-gray-200 mt-1 pt-1">
              <button 
              type="button" 
              className={`${itemStyle} text-red-600`}
              onClick={handleSignOut}
              >
                <FiLogOut /> Sign out
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default DropDown;