import { useState } from "react";
import Logo from "../Components/UI/Logo";
import Search from "../Navigation/Component/Search";
import { RiMenu3Fill } from "react-icons/ri";
import { SlEarphonesAlt } from "react-icons/sl";
import { GrFormNextLink } from "react-icons/gr";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext/useAuth";
import DropDown from "./Component/DropDown";
import { FiLogOut, FiPackage } from "react-icons/fi";


export const NavBar = () => {
  const [isMenu, setIsMenu] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();
  const fullName = user?.user_metadata.full_name ;
const initial = fullName?.charAt(0).toUpperCase() || "?";


const handleSignOut = useAuth().handleSignOut




  return (
    <div className="flex-row">
      <div
        className="bg-[radial-gradient(circle_at_top_right,#472322_0%,#29142E_45%,#1a0e20_100%)] 
    flex justify-between items-center align-middle h-20 px-4 xl:px-10 fixed top-0 z-99 w-full"
      >
        <Logo />

        <div className="xl:block md:block hidden">
          <Search />
        </div>

        <div className=" gap-4 xl:flex md:align-middle md:items-center xl:align-middle xl:items-center md:flex hidden">
         
          
<div className="bg-amber-400 text-center rounded-full w-8 h-8">
  <p className="text-xl ">{initial}</p>
</div>
<DropDown />
        </div>

        <div className=" relative md:hidden  xl:hidden ">
          <div
            className=" bg-[#c57111] p-3 rounded-lg"
            onClick={() => setIsMenu(!isMenu)}
          >
            <RiMenu3Fill className="text-[#F1E9E1]" />
          </div>

          {isMenu && (
  <div
    className="absolute top-full right-3 mt-2 rounded-lg flex justify-center items-start
    flex-col bg-gray-300 z-50 gap-6 font-semibold text-lg text-center
    cursor-pointer w-82 max-w-[120vw] py-6"
  >
   
    <ul className="flex flex-col gap-2 w-full">  
      <li
        className="flex justify-between items-center px-3 py-3 hover:bg-amber-500"
        onClick={() => navigate("/support")}
      >
        
        <div className="flex items-center gap-2">
          <FiPackage />
          <p>My orders</p>
        </div>
        <GrFormNextLink />
      </li>

      <li
        className="flex justify-between items-center px-3 py-3 hover:bg-amber-500"
        onClick={() => navigate("/support")}
      >
        <div className="flex items-center gap-2">
          <SlEarphonesAlt />
          <p>Support</p>
        </div>
        <GrFormNextLink />
      </li>

      <li
        className="flex justify-between items-center px-3 py-3 hover:bg-amber-500"
        onClick={handleSignOut}
      >
        <div className="flex items-center gap-2">
          <FiLogOut className="text-red-600" />
          <p className="text-red-600">SignOut</p>
        </div>
        <GrFormNextLink />
      </li>
    </ul>
  </div>
)}
        </div>
      </div>

      <div className="xl:hidden md:hidden flex justify-center   mt-23">
        <Search />
      </div>
    </div>
  );
};
