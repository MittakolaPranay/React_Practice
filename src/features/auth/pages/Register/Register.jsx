import { useState } from "react";
import { Label, Input, Button, Select} from "../../../../components";
import { registerService } from "../../auth.service";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        role: ""
    });

    let navigate = useNavigate();

    const onChange = (e) => {
        setFormData((prevFormData) => {
            console.log(e.target.value)
            console.log([e.target.name])
            return {
                ...prevFormData,
                [e.target.name]: e.target.value
            };
        });
    };

    const handleSelectInput = (e) => {
        setFormData(prev => {
            return {...prev, role : e.target.value}
        })
    }

    const onSubmit = async (e) => {
        e.preventDefault();
        const response = await registerService(formData);
        console.log("Registration Response: ", response);
        if (response.success) {
            navigate("/login");
        } else {
            alert("Registration Failed: " + response.message);
        }
    }

    let options = [
        { label: "User", value: "user" },
        { label: "Admin", value: "admin" }
    ];


    return (
        <div className="h-screen bg-blue-100 flex justify-center items-center">
            <form onSubmit={onSubmit} className="flex flex-col items-center justify-center p-10 shadow-md gap-3 hover:shadow-lg transition delay-150">
                <h1 className="text-2xl font-bold gap-0.5 text-center">Register Page</h1>
                <div className="input-box flex flex-col gap-1">
                    <Label text="Username" htmlFor="username" />
                    <Input 
                    type="text" 
                    id="username" 
                    name="username" 
                    placeholder="Enter your username"
                    value={formData.username}
                    onChange={onChange}
                    />
                </div>  
                <div className="input-box flex flex-col gap-1">
                    <Label text="Email" htmlFor="email" />
                    <Input
                    type="email" 
                    id="email" 
                    name="email" 
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={onChange}
                    />
                </div>
                <div className="input-box flex flex-col gap-1">
                    <Label text="Password" htmlFor="password" />
                    <Input
                    type="password" 
                    id="password" 
                    name="password" 
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={onChange}
                    />
                </div>

                <div className="input-box flex flex-col gap-1">
                    <Label text="Role" htmlFor="role" />
                    <Select
                        options={options}
                        onChange={handleSelectInput}
                        defaultOption="Select Role"
                        value={formData.role}
                        name="role"
                        id="role"
                    />
                </div>

                <Button label="Register" type="submit" className="register-button" />
            </form>
        </div>
    );
}
export default Register;