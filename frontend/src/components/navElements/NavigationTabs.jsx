import React from "react";
import { NavLink } from "react-router-dom";
import TabsBlock from "./TabsBlock.jsx";
import { APP_ROUTES_NAME } from "../../utils/appRoutesNames.js";

const NavigationTabs = ({ parentStyle }) => {
  return (
    <nav className={`${parentStyle}`}>
      <TabsBlock text={"Home"} path={APP_ROUTES_NAME.homePage} />
    </nav>
  );
};

export default NavigationTabs;
