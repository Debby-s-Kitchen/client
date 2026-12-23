import { useAuth } from "../AuthContext/useAuth";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import Spinner from "../Components/UI/Spinner";




const ProtectedRoute = () => {
const { user, loading } = useAuth();
const location = useLocation();


if (loading) {
    return <Spinner size="w-10 h-10"/>
}else if(user === null) {
 return   <Navigate to="/signup" replace  state={{ from: location }} />

}

console.log({ user, loading });
  return (
    <Outlet />
  )
}

export default ProtectedRoute
