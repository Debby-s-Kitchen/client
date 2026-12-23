import FloatingPlate from "../../Components/FloatingPlate/FloatingPlate";
import Button from "../../Components/UI/Button";
import { NavBar } from "../../Navigation/NavBar";
import Banner from "./Components/Banner";
import Category from "./Components/Category";
import { useState } from "react";
import { useAuth } from "../../AuthContext/useAuth";

const DashBoard = () => {
  const [plateItems, setPlateItems] = useState([]);
 const handleSignOut = useAuth().handleSignOut


  return (
    <div>
      <NavBar />


      <Banner />                         

      <Category plateItems={plateItems} setPlateItems={setPlateItems} />

      <FloatingPlate  />

      <Button
variant="secondary"
onClick={handleSignOut}
>
Signout
</Button>
    </div>
  );
};

export default DashBoard;
