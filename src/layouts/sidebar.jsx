import React, { forwardRef, useContext, useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

import { adminNavLinks, clientNavLinks } from "@/constants";

import { cn } from "@/utils/cn";
import logo from "../assets/LOGO.jpg";
import PropTypes from "prop-types";
import { LoginContext } from "../contexts/loginContext";

export const Sidebar = forwardRef(({ collapsed }, ref) => {
    const { userLoggedIn } = useContext(LoginContext);
    const [roleId, setRoleId] = useState();
    const [currentPath, setCurrentPath] = useState();

    const location = useLocation();

    const isActive = (path) => {
        console.log(path);
        console.log(location.pathname);
        setCurrentPath(location.pathname.split("/")[1]);
        return location.pathname.startsWith(path);
    };

    useEffect(() => {}, [currentPath]);

    useEffect(() => {
        let role = localStorage.getItem("role");
        setRoleId(role);
    }, [userLoggedIn]);

 
    return (
        <aside
            ref={ref}
            className={cn(
                "fixed z-[200] flex h-full w-[240px] flex-col overflow-x-hidden border-r border-slate-50 bg-white shadow-2xl [transition:_width_300ms_cubic-bezier(0.4,_0,_0.2,_1),_left_300ms_cubic-bezier(0.4,_0,_0.2,_1),_background-color_150ms_cubic-bezier(0.4,_0,_0.2,_1),_border_150ms_cubic-bezier(0.4,_0,_0.2,_1)] dark:border-slate-700 dark:bg-slate-900 md:absolute md:z-10",
                collapsed ? "md:w-[70px] md:items-center" : "md:w-[240px]",
                collapsed ? "max-md:-left-full" : "max-md:left-0",
            )}
        >
            <div className="flex items-center justify-center gap-x-3 p-3">{!collapsed && <img src={logo} />}</div>
            <div className="m-1 flex w-full flex-col gap-y-2 overflow-y-auto overflow-x-hidden p-3 [scrollbar-width:_thin]">
                {/* {adminNavLinks.map((navbarLink) => (
                    <nav
                        key={navbarLink.label}
                        className={cn(" w-full relative", collapsed && "md:items-center")}
                    >

                        <NavLink
                            key={navbarLink.label}
                            to={navbarLink.path}
                            state={navbarLink.label}
                            onClick={() => {
                                setCurrentPath(navbarLink.path);
                            }}
                         className={`flex h-[40px] w-full flex-shrink-0  items-center gap-x-3 rounded-lg text-sm font-normal transition-colors 
    ${currentPath === navbarLink.path ? "bg-primary_light text-primary " : "text-text_color"}
    hover:bg-[#edeef0] hover:text-primary ${collapsed ? "justify-center" : "p-3"}`}

                        >
                            <navbarLink.icon
                                size={15}
                                className="flex-shrink-0"
                            />
                            {!collapsed && <p className="whitespace-nowrap">{navbarLink.label}</p>}
                        </NavLink>
                    </nav>
                ))} */}
                {roleId == 1 ? (
                    <>
                        {adminNavLinks.map((navbarLink,index) => (
  <React.Fragment key={index}>
    {navbarLink?.shouldDisplay && (
      <nav
        key={index}
        className={cn("relative w-full", collapsed && "md:items-center")}
      >
        <NavLink
          to={`/${navbarLink.path}`}
          className={({ isActive }) =>
            `flex h-[40px] w-full flex-shrink-0 items-center gap-x-3 rounded-lg text-sm font-normal transition-colors
            ${isActive ? "bg-gray-300 text-primary" : "bg-white text-text_color hover:bg-[#edeef0] hover:text-primary"}
            ${collapsed ? "justify-center" : "p-3"}`
          }
        >
          <img
            src={navbarLink.icon}
            alt={`${navbarLink.label} icon`}
            className="flex-shrink-0 w-[18px] h-[18px]"
          />
          {!collapsed && <p className="whitespace-nowrap">{navbarLink.label}</p>}
        </NavLink>
      </nav>
    )}
  </React.Fragment>
))}



                        
                    </>
                ) : roleId == 2 ? (
                    <>
                        {clientNavLinks.map((navbarLink,index) => {
    return (
        <nav
            key={navbarLink.label}
            className={cn("relative w-full", collapsed && "md:items-center")}
        >
            <NavLink
                key={navbarLink.label}
                to={navbarLink.path}
                className={`flex h-[40px] w-full flex-shrink-0 items-center gap-x-3 rounded-lg text-sm font-normal transition-colors ${
                    location.pathname.split("/")[1] === navbarLink.path
                        ? "bg-primary_light text-primary"
                        : "text-text_color"
                } hover:bg-[#edeef0] hover:text-primary ${collapsed ? "justify-center" : "p-3"}`}
            > <img
            src={navbarLink.icon}
            alt={`${navbarLink.label} icon`}
            className="flex-shrink-0 w-[18px] h-[18px]"
          />
                {/* <navbarLink.icon size={20} className="flex-shrink-0" /> */}
                {!collapsed && <p className="whitespace-nowrap">{navbarLink.label}</p>}
            </NavLink>
        </nav>
    );
})}

                    </>
                ) : (
                    <></>
                )}
            </div>
        </aside>
    );
});

Sidebar.displayName = "Sidebar";

Sidebar.propTypes = {
    collapsed: PropTypes.bool,
};
