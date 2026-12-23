import Button from "../../Components/UI/Button"
import { useNavigate } from "react-router-dom"




const SupportBtn = () => {


const navigate = useNavigate();


  return (
    <div className="xl:flex md:flex hidden ">
      



<Button
variant="outline"
type="button"
loading={false}
disabled={false}
className="xl:w-30 md:w-25 text-white"
onClick={() => navigate("/support")}
>
    Support
</Button>




    </div>
  )
}

export default SupportBtn
