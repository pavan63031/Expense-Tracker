// import { useContext, useEffect } from "react";
// import { userContext } from "../context/userContext";
// import { useNavigate, useLocation } from "react-router-dom";
// import axiosInstance from "../utils/axiosInstance";
// import { API_PATHS } from "../utils/apiPaths";

// export const useUserAuth = () => {
//   const { user, updateUser, clearUser } = useContext(userContext);
//   const navigate = useNavigate();
//   const location = useLocation();

//   useEffect(() => {
//     if (user) return; // already have user, do nothing

//     let isMounted = true;

//     const fetchUserInfo = async () => {
//       try {
//         const response = await axiosInstance.get(API_PATHS.AUTH.GET_USER, {
//           withCredentials: true, // 🔥 important for cookies
//         });

//         if (isMounted && response.data) {
//           updateUser(response.data);
//         }
//       } catch (error) {
//         console.error("Failed to fetch user info:", error);

//         if (isMounted) {
//           clearUser();
//           if (location.pathname !== "/login") {
//             navigate("/login");
//           }
//         }
//       }
//     };

//     fetchUserInfo();

//     return () => {
//       isMounted = false;
//     };
//   }, [user, updateUser, clearUser, navigate, location.pathname]);
// };



// // import { useContext, useEffect } from "react";
// // import { userContext } from "../context/userContext";
// // import { useNavigate } from "react-router-dom";
// // import axiosInstance from "../utils/axiosInstance";
// // import { API_PATHS } from "../utils/apiPaths";

// // export const useUserAuth = () => {
// //   const { user, updateUser, clearUser } = useContext(userContext);
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     // If user is already in context, do nothing.
// //     if (user) return;

// //     let isMounted = true;

// //     const fetchUserInfo = async () => {
// //       try {
// //         const response = await axiosInstance.get(API_PATHS.AUTH.GET_USER);
// //         if (isMounted && response.data) {
// //           updateUser(response.data);
// //         }
// //       } catch (error) {
// //         console.error("Failed to fetch user info:", error);
// //         if (isMounted) {
// //           clearUser();
// //           navigate("/login");
// //         }
// //       }
// //     };

// //     fetchUserInfo();

// //     // Cleanup function to run when the component unmounts
// //     return () => {
// //       isMounted = false;
// //     };
// //   }, [user, updateUser, clearUser, navigate]);
// // };

// hooks/useAuthUser.js
import { useContext, useEffect } from "react";
import { userContext } from "../context/userContext";
import { useNavigate } from "react-router-dom";

export const useAuthUser1 = () => {
  const { user, updateUser, clearUser } = useContext(userContext);
  const navigate = useNavigate();

  // Load user from localStorage if not in context
  useEffect(() => {
  if (!user) {
    const savedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (savedUser && token) {
      try {
        const parsedUser = JSON.parse(savedUser);
        if (parsedUser) {
          updateUser(parsedUser);
        }
      } catch (err) {
        console.error("Failed to parse saved user:", err);
        localStorage.removeItem("user"); // cleanup bad value
        clearUser();
      }
    }
  }
}, [user, updateUser, clearUser]);

  // Helpers
  const isLoggedIn = !!user;

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    clearUser();
    navigate("/login");
  };

  return {
    user,
    isLoggedIn,
    token: localStorage.getItem("token"),
    updateUser: (userData, token) => {
      if (token) {
        localStorage.setItem("token", token);
      }
      localStorage.setItem("user", JSON.stringify(userData));
      updateUser(userData);
    },
    logout,
  };
};

