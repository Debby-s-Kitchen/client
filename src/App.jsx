import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardWithSplash from "./Pages/DashBoard/Components/DashboardwithSplash"; // new wrapper
import SignUp from "./Pages/Auth/SignUp";
import SignIn from "./Pages/Auth/SignIn";
import ForgetPassword from "./Pages/Auth/ForgetPassword";
import ResetPassword from "./Pages/Auth/ResetPassword";
import OTP from "./Pages/Auth/Otp";
import Address from "./Pages/Address/Address"
import Checkout from "./Pages/CheckOut/Checkout";
import Payment from "./Pages/Payment/Payment";
import Support from "./Pages/Support/Support";
import { Toaster } from "sonner";
import { AuthProvider } from "./AuthContext/AuthProvider";
import ProtectedRoute from "./Routes/ProtectedRoute";
import PlatePage from "./Components/FloatingPlate/PlatePage";





function App() {
  return (
    <AuthProvider>
    <Router>
       <Toaster position="top-right" duration={6000} />
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/forgetpassword" element={<ForgetPassword />} />
        <Route path="/resetpassword" element={<ResetPassword />} />
        <Route path="/otp" element={<OTP />} />
<Route element={<ProtectedRoute />}>
        <Route path="/address" element={<Address />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />  
        </Route>
        <Route path="/support" element={<Support />} />
        <Route path="/" element={<DashboardWithSplash />} />
        <Route path="/plate" element={<PlatePage />} />
      </Routes>
    </Router>
    </AuthProvider>
  );
}

export default App;