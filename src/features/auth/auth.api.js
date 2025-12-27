

export async function registerApi(formData) {
   try {
        console.log("Registering user with data: ", formData);
        return { success: true, message: "User registered successfully" };
   } catch (error) {
        console.error("Error registering user:", error);
        return { success: false, message: "Registration failed" };
   }
}

export async function loginApi(formData) {

    const token = (Math.floor(Math.random() * 1000000) + 1).toString(); 
    let role ;
    if (formData.username.toLowerCase() === "admin") {
        role = "admin";
    } else if (formData.username.toLowerCase() === "user") {
        role = "user";
    } else {
        role = "none"; 
    }
    try {
        console.log("Logging in user with data: ", formData);
        return { success: true, token: token, user: { username: formData.username }, role: role };
    } catch (error) {
        console.error("Error logging in user:", error);
        return { success: false, message: "Login failed" };
    }       
}