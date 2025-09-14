import React, { useContext, useState } from 'react'
import AuthLayout from '../../components/layouts/AuthLayout'
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { validateEmail } from '../../utils/helper';
import { userContext } from '../../context/userContext';

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const {updateUser} = useContext(userContext);
  const navigate = useNavigate();



  // const handleLogin = async (e) => {
  //   e.preventDefault();
  //   // Your login logic here
  //   if (!email || !password) {
  //     setError("Email and Password are required");
  //     return;
  //   }
  //   if(!validateEmail(email)){
  //         setError("Please Enter Valid Email Address");
  //         return;
  //       }
  //   setError("");
  //   console.log("Logging in with:", email, password);
   
  //   try{
  //     const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN,{
  //       email,
  //       password,
  //     });
  //     const {token,user} = response.data;
  //     if(token){
  //       localStorage.setItem("token",token);
  //       navigate("/dashboard");
  //     }}
  //     catch(err){
  //       if(error.response && error.response.data.message){
  //         setError(error.response.data.message);
  //       }
  //       else{
  //         setError("Something Wnet Wrong");
  //       }
  //     }
  // };

//   const handleLogin = async (e) => {
//   e.preventDefault();

//   if (!email || !password) {
//     setError("Email and Password are required");
//     return;
//   }
//   if (!validateEmail(email)) {
//     setError("Please enter a valid email address");
//     return;
//   }

//   setError("");
//   try {
//     const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
//       email,
//       password,
//     });

//     const { token, user } = response.data;

//     if (token) {
//       localStorage.setItem("token", token);
//       localStorage.setItem("user", JSON.stringify(user)); // optional
//       navigate("/dashboard");
//     }
//   } catch (err) {
//     if (err.response && err.response.data.message) {
//       setError(err.response.data.message);
//     } else {
//       setError("Something went wrong");
//     }
//   }
// };

const handleLogin = async (e) => {
  e.preventDefault();

  if (!email || !password) {
    setError("Email and Password are required");
    return;
  }
  if (!validateEmail(email)) {
    setError("Please enter a valid email address");
    return;
  }

  setError(""); // reset old error

  try {
    const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
      email,
      password,
    });

    // console.log("Login Response:", response.data); // ✅ Debugging
console.log("Login Response:", JSON.stringify(response.data, null, 2));

    const { token, user, message } = response.data;

    // ✅ If API sends success/failure flag
    if (!token) {
      setError(message || "Invalid login. Please try again.");
      return; // stop redirect
    }

    // ✅ If login successful
    localStorage.setItem("token", token);
    updateUser(user);
    localStorage.setItem("user", JSON.stringify(user));
    navigate("/dashboard");
  } catch (err) {
    console.error("Login Error:", err);

    if (err.response && err.response.data.message) {
      setError(err.response.data.message);
    } else if (err.message) {
      setError(err.message);
    } else {
      setError("Something went wrong. Please try again.");
    }
  }
};

  return (
    <AuthLayout>
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Welcome Back</h3>
          <p className="text-gray-500 mb-6">Please enter your details to login</p>

          {error && (
            <p className="text-red-500 text-sm mb-4">{error}</p>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="text"
                value={email}
                onChange={({ target }) => setEmail(target.value)}
                placeholder="john@example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={({ target }) => setPassword(target.value)}
                placeholder="Min 6 Characters"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Login
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-4">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-indigo-600 hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}

export default Login;
