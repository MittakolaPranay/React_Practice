import { Outlet,useNavigate } from "react-router-dom";
import { Button } from "../../../../components";
import { useAuth } from "../../../auth/useAuth";

function UserDashboard() { 
    const { logout } = useAuth();
    const navigate = useNavigate();

    return <div className="h-screen bg-blue-100 flex justify-center items-center flex-col gap-2">
        <h1 className="text-black font-bold text-2xl">User Dashboard</h1>
        <p className="text-gray-500 font-500">Welcome to your dashboard!</p>

        <Button label={"Log out"} onClick={() => {logout();}}/>
        <Button label={"See Profile"} onClick={() => navigate("/user/profile")}/>

        <Outlet/>
    </div>

}   

export default UserDashboard;