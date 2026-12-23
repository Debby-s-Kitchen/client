


import { useState } from "react";
import AuthForm from "../../Components/Auth/AuthForm";
import Input from "../../Components/UI/Input";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../SupabaseClient";
import { toast } from "sonner";
import Spinner from "../../Components/UI/Spinner";












const ResetPassword = () => {
const [password, setPassword] = useState("");
const [confirmPass, setConfirm] = useState("");
const [loading, setIsLoading] = useState(false)



const navigate = useNavigate();

    
  const handleSubmit = async (e) => {
    e.preventDefault();


try{

if(password !== confirmPass) {
  toast.error("password does not match")
  return;
}else if(!password.trim()) {
  toast.error("please input your password")
  return;
} else if(!confirmPass.trim()) {
  toast.error("please retype your password")
  return;
}else if(password.length < 8) {
  toast.error("password should be atleast 8 characters")
  return;
}  


setIsLoading(true)


const { error } = await supabase.auth.updateUser({
  password: password.trim(),
});

if(error) {
toast.error("something went wrong: " + error.message)
}else{
  toast.success("password created!!!")
  navigate("/signin")
}


}catch(error){
toast.error("an error occured: " + error.message)
}finally{
setIsLoading(false)
}




  };

  return (
    <AuthForm
      title="Reset Password"
      buttonText={loading? <Spinner size="w-4 h-4"/> : "Confirm"}
      disabled={loading}
      onSubmit={handleSubmit}
    >

      

      

      <Input
        type="password"
        placeholder="New Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Input
        type="password"
        placeholder="Confirm Password"
        value={confirmPass}
        onChange={(e) => setConfirm(e.target.value)}
      />

     


      
    </AuthForm>
  );
};

export default ResetPassword;