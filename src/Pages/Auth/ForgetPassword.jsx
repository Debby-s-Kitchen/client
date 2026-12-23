import AuthForm from "../../Components/Auth/AuthForm";
import Input from "../../Components/UI/Input";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "../../SupabaseClient";
import Spinner from "../../Components/UI/Spinner";

const ForgetPassword = () => {
const [email, setEmail] = useState("")
const [loading, setIsLoading] = useState(false)

 






  const reset = async (e) => {

    e.preventDefault();

    try{


if(!email.trim()) {
  toast.error("please enter your email")
  return;
}

setIsLoading(true)

const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
redirectTo: "http://localhost:5173/resetpassword"
})

if(error) {
  toast.error("something went wrong: " + error.message)
}else{
  toast.success("please check your email for a reset link")
}


    }catch(error){
toast.error("failed: " + error.message) 
    }finally{
setIsLoading(false)
    }



  };

  

  return (
    <AuthForm
      title="Forgot Password"
      disabled={loading}
      buttonText={loading? <Spinner size="w-4 h-4"/> : "Reset my Password"}
      onSubmit={reset}
    >
      <div>
        <p className="text-black text-xs">
          Please provide the email address associated with your account to
          recover your password
        </p>
      </div>

      <Input type="email" 
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      />
    </AuthForm>
  );
};

export default ForgetPassword;
