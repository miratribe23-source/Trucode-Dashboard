import { Outlet, useLocation, useNavigate } from "react-router-dom";

import { useMediaQuery } from "@uidotdev/usehooks";
import { useClickOutside } from "@/hooks/use-click-outside";

import { Sidebar } from "@/layouts/sidebar";
import { Header } from "@/layouts/header";

import { cn } from "@/utils/cn";
import { useEffect, useRef, useState } from "react";

const Layout = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");
    const role = localStorage.getItem("role");
    const location = useLocation();
    console.log("Location", location);
    const isDesktopDevice = useMediaQuery("(min-width: 768px)");
    const [collapsed, setCollapsed] = useState(!isDesktopDevice);

    const sidebarRef = useRef(null);

    // useEffect(()=>{
    //     if(!role || !user || !token){
    //         navigate('/');
    //         return;
    //     }
    
    // },[role, token, user])

    useEffect(() => {
        setCollapsed(!isDesktopDevice);
    }, [isDesktopDevice]);

    useClickOutside([sidebarRef], () => {
        if (!isDesktopDevice && !collapsed) {
            setCollapsed(true);
        }
    });

    return (
        <div className="min-h-screen bg-[#f5f5f9] transition-colors dark:bg-slate-950">
            <div
                className={cn(
                    "pointer-events-none absolute inset-0 -z-10 bg-black opacity-0 transition-opacity",
                    !collapsed && "max-md:pointer-events-auto max-md:z-50 max-md:opacity-30",
                )}
            />
            <Sidebar
                ref={sidebarRef}
                collapsed={collapsed}
            />
            <div className={cn("transition-[margin] duration-300 4xl:mx-auto max-w-[1500px]", collapsed ? "md:ml-[70px] 4xl:ml-auto" : "md:ml-[240px] 4xl:ml-auto")}>
        <Header
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            isDesktopDevice={isDesktopDevice}
            className="mt-4 mb-4 mx-8"  
        />
        <div className="h-[calc(100vh-60px)] overflow-y-auto overflow-x-hidden flex flex-col gap-2  mx-4">
            {/* <nav className="text-text_color text-sm my-1">Dashboard {location?.state !== 'Dashboard' && <>/ {location?.state}</>}</nav>             */}
            <Outlet />
        </div>
    </div>
        </div>
    );
};

export default Layout;
