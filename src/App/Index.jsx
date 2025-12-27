import { Button } from "../components";
import { useNavigate } from "react-router-dom";

function Index() {
    let navigate = useNavigate();

    const loginButtonClick = () => {
        console.log("Login Button Clicked");
        navigate("/login");
    }
    const signUpButtonClick = () => {
        console.log("Sign Up Button Clicked");
        navigate("/register");
    }
    return <div className="h-screen flex justify-center items-center gap-10 bg-blue-100">
        <Button 
         label={"Log in"}
         onClick={loginButtonClick}
         type={"button"}

        />

        <Button 
         label={"Sign Up"}
         onClick={signUpButtonClick}
         type={"button"}
        />
    </div>
}

export default Index;