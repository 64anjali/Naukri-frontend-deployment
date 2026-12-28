// const API_URL="http://localhost:3000";

// export const signup = async (useData)=>{
//     try{
//         const response=await fetch(`${API_URL}/users`,{
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify(useData)
//         });
//         const data=await response.json();
//         return data;
//     }catch(error){
//         console.error("Error occurred while signing up:", error);
//         throw error;
//     }
// }
// export const login = async (email,password)=>{
//     console.log(typeof(password));
//     console.log(email,password,"test");
//     try{
//         const response=await fetch(`${API_URL}/users?email=${email}&password=${password}`);
//         console.log(response)
//         const data=await response.json();
//         console.log(data,"data");
//         if(data.length>0){
//             return data[0];
//         }else{
//             throw new Error("Invalid email or password"); 
//         }
//     }catch(error){
//         console.error("Error occurred while logging in:", error);
//         throw error;
//     }
// }

// export const logout=()=>{
//     return localStorage.removeItem("user");
// }
// export const isAuthenticated=()=>{
//     return JSON.parse(localStorage.getItem("user"));
// }


const API_URL = "\https://naukri-api-g6bp.onrender.com";

// Register a new user
export const signup = async (userData) => {
  try {
    // Check whether this email is already registered
    const checkResponse = await fetch(
      `${API_URL}/users?email=${encodeURIComponent(userData.email)}`
    );

    if (!checkResponse.ok) {
      throw new Error("Unable to check existing users");
    }

    const existingUsers = await checkResponse.json();

    if (existingUsers.length > 0) {
      throw new Error("An account with this email already exists");
    }

    // Create a new account
    const response = await fetch(`${API_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(userData)
    });

    if (!response.ok) {
      throw new Error("Failed to create account");
    }

    return await response.json();

  } catch (error) {
    console.error("Error occurred while signing up:", error);
    throw error;
  }
};

// Login an existing user
export const login = async (email, password) => {
  try {
    const response = await fetch(
      `${API_URL}/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
    );

    if (!response.ok) {
      throw new Error("Login request failed");
    }

    const data = await response.json();

    if (data.length > 0) {
      return data[0];
    }

    throw new Error("Invalid email or password");

  } catch (error) {
    console.error("Error occurred while logging in:", error);
    throw error;
  }
};

// Logout
export const logout = () => {
  localStorage.removeItem("user");
};

// Check authentication
export const isAuthenticated = () => {
  return JSON.parse(localStorage.getItem("user"));
};