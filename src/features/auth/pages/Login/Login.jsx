import { useState } from "react";
import { Input, Label, Button } from "../../../../components";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../useAuth.js";
import "./Login.css";

function Login() {

    const[formData, setFormData] = useState({
        username: "",
        password: ""
    });

    const navigate = useNavigate();

    const { login } = useAuth();

    const handleChange = (e) => {
        setFormData((prevFrormData) => {
            return {
                ...prevFrormData,
                [e.target.name] : e.target.value
            }
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const userData = await login(formData);

        if( !userData ) {
            alert("Login failed");
        } else if (userData.role === "admin") {
            navigate("/admin");
        } else if (userData.role === "user") {
            navigate("/user");
        } else {
            alert("Check ypur login credential")
        }
    }

    return <div className="app__login_form h-screen bg-blue-100 flex flex-col justify-center items-center">
        <form onSubmit={handleSubmit} className="flex justify-center  gap-3 flex-col p-10 shadow-md hover:shadow-lg">
            <h1 className="text-2xl font-bold gap-0.5 text-center ">Login Page</h1>
            <div className="input-box flex flex-col">
                <Label text="Username:" htmlFor="username" />
                <Input 
                type="text" 
                id="username" 
                name="username" 
                placeholder="Enter your username"
                value={formData.username} 
                onChange={handleChange} 
                className="p-2 border border-black rounded-xl focus:outline-blue-500"
                />
            </div>

            <div className="input-box flex flex-col gap-0.5">
                <Label text="Password:" htmlFor="password" />
                <Input 
                type="password" 
                id="password" 
                name="password" 
                placeholder="Enter your password" 
                nvalue={formData.password}
                onChange={handleChange}
                className="p-2 border border-black rounded-xl focus:outline-blue-500"
                />
            </div>

            <Button label="Login" type="submit"/>
        </form>
    </div>
}

export default Login;