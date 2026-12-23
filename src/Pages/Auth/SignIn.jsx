import AuthForm from "../../Components/Auth/AuthForm";
import Input from "../../Components/UI/Input";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../../SupabaseClient";
import { useState } from "react";
import { toast } from "sonner";
import Spinner from "../../Components/UI/Spinner";












const SignIn = () => {

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [loading, setIsLoading] = useState(false)

const location = useLocation();


const navigate = useNavigate();
const forgot = () => {
    navigate("/forgetpassword")
}

const sign = async (e) => {
    


try{
  e.preventDefault();

  if(!email.trim()) {
    toast.error("please enter your email")
    return;
  }else if (!password.trim()) {
    toast.error("please enter your password")
    return;
  }

setIsLoading(true)

const { error } = await supabase.auth.signInWithPassword({
email: email.trim(),
password: password,

})

if(error) {
  toast.error("something went wrong: " + error.message)
}else{
  toast.success("signin successful!!")
  if(location.state?.from?.pathname) {
    navigate(location.state?.from?.pathname)
  }else{
    navigate("/checkout")
  }
}


}catch (error){
toast.error("signin failed: " + error.message)
}finally{
setIsLoading(false)
}



}
    
 

  return (
    <AuthForm
      title="Welcome Back"
      disabled={loading}
      buttonText={loading? <Spinner size="w-4 h-4"/> :  "SignIn"}
      onSubmit={sign}
    >

      

      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />


      <div>
        <p>  <span className="text-teal-800 cursor-pointer border-b" onClick={forgot} >Forgot Password?</span>  </p>
      </div>

    </AuthForm>
  );
};

export default SignIn;