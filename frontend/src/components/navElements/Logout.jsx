import React, { useContext } from "react";
import { logout } from "../../api/authApi";
import { AuthContext } from "../../context/authContext";
import { useNavigate } from "react-router-dom";
import { APP_ROUTES_NAME } from "../../utils/appRoutesNames";
import { FaSignOutAlt } from "react-icons/fa";

const Logout = () => {
  const { setCurrUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const logoutUser = async () => {
    try {
      const response = await logout();
      setCurrUser(null);
      navigate(APP_ROUTES_NAME.homePage);
    } catch (error) {
      console.log(error);
    } finally {
    }

    logout();
  };

  return (
    <button
      onClick={() => logoutUser()}
      className={` cursor-pointer transition-transform duration-150
    hover:brightness-150
   
    active:scale-90

    `}
    >
      <FaSignOutAlt className=" text-2xl text-blue-zodiac font-black" />
    </button>
  );
};

export default Logout;
