// import React, { useContext } from "react";
// import { userContext } from "../../context/userContext";
// import SideMenu from "./SideMenu";
// import Navbar from "./Navbar";

// const DashboardLayout = ({ children, activeMenu }) => {
//   const { user } = useContext(userContext);

//     const token = localStorage.getItem("token");
//   console.log(token);
//   return (
//     <div className="">
//       <Navbar activeMenu={activeMenu} />
//       {user && (
//         <div className="flex">
//           <div className="max-[1080px]:hidden">
//             <SideMenu activeMenu={activeMenu} />
//           </div>

//           <div className="grow mx-5">{children}</div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default DashboardLayout;
import React, { useEffect, useState } from "react";
import SideMenu from "./SideMenu";
import Navbar from "./Navbar";
import {jwtDecode} from "jwt-decode";

const DashboardLayout = ({ children, activeMenu }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token); // ✅ decode payload
        console.log("Decoded user:", decoded);
        

        setUser(decoded); // store decoded user info
      } catch (err) {
        console.error("Invalid token:", err);
        localStorage.removeItem("token"); // cleanup
      }
    }
  }, []);

  return (
    <div>
      <Navbar activeMenu={activeMenu} />
      {user && (
        <div className="flex">
          <div className="max-[1080px]:hidden">
            <SideMenu activeMenu={activeMenu} />
          </div>

          <div className="grow mx-5">{children}</div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;

