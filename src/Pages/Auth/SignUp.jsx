import AuthForm from "../../Components/Auth/AuthForm";
import Input from "../../Components/UI/Input";
import { supabase } from "../../SupabaseClient";
import { useState } from "react";
import { toast } from "sonner";
import Spinner from "../../Components/UI/Spinner";
import { useNavigate } from "react-router-dom";



const SignUp = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setIsLoading] = useState(false);
  const phonePattern = /^[0-9]{10,15}$/;

  const navigate = useNavigate();
 

  const handleSignUp = async (e) => {
    try {
      e.preventDefault();
      

      if (!fullName.trim()) {
        toast.error("fullname cannot be empty");
        return;
      } else if (!email.trim()) {
        toast.error("email cannot be empty");
        return;
      } else if (!password.trim()) {
        toast.error("password cannot be empty");
        return;
      } else if (!phone.trim()) {
        toast.error("phone number cannot be empty");
        return;
      }
      if (!phonePattern.test(phone.trim())) {
        toast.error("Please enter a valid phone number.");
        return;
      }
      if (password.length < 8) {
        toast.error("password should be at least 8 characters ");
        return;
      }

      setIsLoading(true);

      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password: password,

        options: {
          emailRedirectTo: "http://localhost:5173/signin",

          data: {
            full_name: fullName.trim(),
            phone: phone.trim(),
          },
        },
      });

      if (error) {
        toast.error("Signup failed: " + error.message);
      } else {
        toast.success(
          "Signup successful! Please check your email to verify your account.",
        );
 navigate("/signin");
      }
    } catch (error) {
      toast.error("failed: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthForm
      title="Create Account"
      buttonText={loading ? <Spinner size="w-4 h-4"/> : "Sign up"}
      onSubmit={handleSignUp}
      disabled={loading}
    >
      <Input
        type="text"
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />

      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Input
        type="tel"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <div>
        <p>
          Already have an account?{" "}
          <span className="text-teal-800 cursor-pointer border-b" onClick={() => navigate("/signin")}>
            SignIn
          </span>{" "}
        </p>
      </div>

    </AuthForm>
  );
};

export default SignUp;
