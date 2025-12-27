import AuthContext from "./auth.context";
import { useState, useEffect, use } from "react";
import { loginService } from "./auth.service";  

function AuthProvider({ children }) {

    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null);
    const [role, setRole] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser) {
            setToken(storedUser.token);
            setUser(storedUser.username);
            setRole(storedUser.role);
            setIsLoggedIn(true);
        }

        return () => {
            localStorage.removeItem("user");
        }
    },[]);

    const login = async (formData) => {
        const response = await loginService(formData);

        if (response.success) {

            const userData = {
                token: response.token,
                username: response.user.username,
                role: response.role
            };     
            localStorage.setItem("user", JSON.stringify(userData));
            setToken(response.token);
            setUser(response.user.username);
            setIsLoggedIn(true);
            setRole(response.role);

            console.log("data from auth login",userData);

            return userData;
        }
        return null;
    }

    const logout = () => {

        console.log("Logging out user: ", user);
        setToken(null);
        setUser(null);
        setIsLoggedIn(false);
        setRole(null);
        localStorage.removeItem("user");
    }


    const value = {
        token,
        user,
        role,
        isLoggedIn,
        login,
        logout
    }

    return <AuthContext.Provider value={value}>
        {children}
    </AuthContext.Provider>
}

export { AuthProvider };