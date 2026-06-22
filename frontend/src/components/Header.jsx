import React, { useEffect, useState } from "react";
import PageIcon from "./navElements/PageIcon";
import SearchBlock from "./navElements/SearchBlock";
import AccountBlock from "./navElements/AccountBlock";
import NavigationTabs from "./navElements/NavigationTabs";
import Wrapper from "./Wrapper";
import { TiThMenu } from "react-icons/ti";
import Menu from "./navElements/Menu";
import Backdrop from "./Backdrop";

const Header = () => {
  const [menuState, setMenuState] = useState(false);

  useEffect(() => {
    console.log("hello");
    if (menuState) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [menuState]);

  return (
    <header
      className={`w-full relative z-40 ${menuState ? "" : "overflow-hidden"}`}
    >
      {/* upper */}
      <div className="flex items-center justify-between px-14 py-3">
        {/* icon */}
        <PageIcon />

        {/* account and cart menu icon */}
        <div className=" flex p-3.5 sm:p-0 flex-row gap-x-2 md:gap-x-4 items-center justify-self-end">
          {/*search */}
          <SearchBlock />
          <AccountBlock />

          <div className="block md:hidden">
            <button
              onClick={() => setMenuState(true)}
              className={` cursor-pointer transition-transform duration-150
    hover:brightness-150
   
    active:scale-90

    `}
            >
              <TiThMenu className="text-blue-zodiac text-lg font-black" />
            </button>
          </div>
        </div>
      </div>

      {/*navigation links and drop downs*/}
      <section className="border-t hidden  md:block border-gray-200 border-b-2 border-b-athens-gray shadow-2xs px-14 ">
        <NavigationTabs
          parentStyle={
            "grid  md:grid-cols-[repeat(4,auto)] lg:grid-cols-[repeat(7,auto)] items-center gap-x-3 "
          }
        />
      </section>

      <Menu setMenuState={setMenuState} menuState={menuState} />
      {menuState && <Backdrop />}
    </header>
  );
};

export default Header;
