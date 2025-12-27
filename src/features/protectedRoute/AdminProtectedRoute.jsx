import { Button } from "../../components";
import { useAuth } from "../auth/useAuth";
import { useNavigate } from "react-router-dom";

function AdminProtectedRoute({ children }) { 
    const { role, isLoggedIn } = useAuth();
    const navigate = useNavigate();

    if (!isLoggedIn) {
        return <h1 style={{color: "red"}}>Access Denied. Please log in to view this page. <Button label={"Log in"} onClick={() => {navigate("/login");}}/></h1>;
    }

    if (role !== "admin") {
        return <h1 style={{color: "red"}}>Access Denied. You do not have permission to view this page.</h1>;
    } 
    
    if (role === "none") {
        return <h1 style={{color: "red"}}>Access Denied. You do not have permission to view this page.</h1>;
    }
    return children;
}
export default AdminProtectedRoute;