 
import { useTheme } from "@/hooks/use-theme";
import { BellIcon } from '@heroicons/react/24/outline';
import { ChevronsLeft } from "lucide-react";
import { GrPrevious } from "react-icons/gr";
import { AiOutlineClose } from "react-icons/ai";


import { useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import PropTypes from "prop-types";

import { LoginContext } from "../contexts/loginContext";
import { getAllNotifications } from "../api_services/notificationAlertService";

function countCharacter(str, char) {
    return str.split(char).length - 1;
}

function formatDate(timestamp) {
    const date = new Date(timestamp);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
}

function formatTime(timestamp) {
    const date = new Date(timestamp);
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    const formattedMinutes = minutes.toString().padStart(2, '0');
    return `${hours}:${formattedMinutes} ${ampm}`;
}

export const Header = ({ collapsed, setCollapsed, isDesktopDevice }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { setIsUserLoggedIn, userLoggedIn } = useContext(LoginContext);
    const { theme, setTheme } = useTheme();

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const [pathnameLength, setPathnameLength] = useState(0);
    const [roleId, setRoleId] = useState();
    const [currentUser, setCurrentUser] = useState();
    const [notifications, setNotifications] = useState(null);
    const [lastNotification, setLastNotification] = useState(null);

    // Refs
    const bellButtonRef = useRef(null);
    const notificationModalRef = useRef(null);
    const userButtonRef = useRef(null);
    const userDropdownRef = useRef(null);

    const Logout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/");
        setIsUserLoggedIn(false);
        Swal.fire({ title: `Logout Successful!`, icon: "success" });
    };

    const fetchAllAlertsFromServer = async () => {
        try {
            const response = await getAllNotifications();
            setNotifications(response.data);
        } catch (error) {
            console.error("Error fetching notifications", error);
        }
    };

    useEffect(() => {
        setRoleId(localStorage.getItem("role"));
        setCurrentUser(JSON.parse(localStorage.getItem("user")));
    }, [userLoggedIn]);

    useEffect(() => {
        setPathnameLength(location.pathname.split("/").length);
    }, [location]);

    useEffect(() => {
        fetchAllAlertsFromServer();
    }, []);

    useEffect(() => {
        if (notifications?.length > 0) {
            setLastNotification(notifications[notifications.length - 1]);
        }
    }, [notifications]);

    useEffect(() => {
        function handleClickOutside(event) {
            if (
                isNotificationOpen &&
                notificationModalRef.current &&
                !notificationModalRef.current.contains(event.target) &&
                bellButtonRef.current &&
                !bellButtonRef.current.contains(event.target)
            ) {
                setIsNotificationOpen(false);
            }

            if (
                isDropdownOpen &&
                userDropdownRef.current &&
                !userDropdownRef.current.contains(event.target) &&
                userButtonRef.current &&
                !userButtonRef.current.contains(event.target)
            ) {
                setIsDropdownOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isNotificationOpen, isDropdownOpen]);

    return (
        <>
            <header className="relative flex h-[70px] items-center justify-end px-4 transition-colors dark:bg-slate-900">
                <div className={`flex items-center gap-x-3 absolute ${isDesktopDevice ? '-left-4' : 'left-0'} z-50 bg-slate-200 rounded-full p-1 3xl:hidden`}>
                    <button
                        className="btn-ghost size-6 p-1 bg-primary rounded-full text-white hover:text-primary"
                        onClick={() => setCollapsed(!collapsed)}
                    >
                        <ChevronsLeft className={collapsed ? "rotate-180" : ""} />
                    </button>
                </div>
                <div className={`w-full bg-white flex items-center ${countCharacter(location.pathname, '/') ? 'justify-between' : 'justify-end'} gap-x-6 pr-8 shadow-lg py-2 rounded-md`}>
                    {pathnameLength > 2 && (
                        <button
                            className="ml-2 flex w-full items-center gap-1 rounded-md bg-primary px-2 py-1 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
                            onClick={() => navigate(-1)}
                        >
                            <GrPrevious /> Back
                        </button>
                    )}
                    <div className="flex items-center gap-2 flex-1 justify-end">
                        {/* Notification */}
                        <div className="relative">
                            <button
                                ref={bellButtonRef}
                                className="relative p-2 rounded-full  hover:bg-gray-200"
                                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                            >
                                <BellIcon className="w-6 h-6 text-gray-600" />
                                 <span
  className="absolute -top-1 -right-1 px-1.5 h-5 min-w-[20px] text-xs font-bold text-white bg-red-600 rounded-full flex items-center justify-center"
>
  {notifications?.length > 9 ? '9+' : notifications?.length}
</span>

                            </button>
                        </div>

                        {/* User dropdown button */}
                        <button
                            ref={userButtonRef}
                            className="size-10 h-9 w-9 overflow-hidden rounded-full bg-primary text-white"
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        >
                            {currentUser?.name?.slice(0, 1)?.toUpperCase()}
                        </button>
                    </div>
                </div>
            </header>

            {/* User Dropdown */}
            <div
                ref={userDropdownRef}
                className={`${
                    isDropdownOpen ? "block" : "hidden"
                } absolute right-10 top-20 z-10 w-full max-w-sm rounded-lg border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800`}
            >
                <div className="relative flex flex-col items-center pb-10 ">

  {/* ❌ Close Button */}
  <button
    onClick={() => setIsDropdownOpen(false)}
    aria-label="Close"
    className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 dark:hover:text-white transition-colors duration-200"
  >
    <AiOutlineClose className="w-5 h-5" />
  </button>

  <h5 className="mb-1 text-xl font-medium text-gray-900 dark:text-white">
    {currentUser?.name}
  </h5>

  <span className="text-sm text-gray-500 dark:text-gray-400">
    {currentUser?.role_id === 1 ? "Admin" : "Customer Support"}
  </span>

  <div className="mt-4 flex md:mt-6">
    <button
      onClick={Logout}
      className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-center text-sm font-medium text-white hover:bg-[#0808085e]"
    >
      Logout
    </button>
  </div>
</div>

            </div>

            {/* Notification Modal */}
            <div
                ref={notificationModalRef}
                className={`${
                    isNotificationOpen ? "block" : "hidden"
                } absolute right-10 top-20 z-50 w-full max-w-md rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:p-6`}
            >
                <div className="mb-2 flex items-center justify-between">
                    <h5 className="text-xl font-medium text-gray-800 dark:text-white">All Notifications</h5>
                     <button
    onClick={() => setIsNotificationOpen(false)}
    aria-label="Close"
    className="text-gray-500 hover:text-gray-700 dark:hover:text-white transition-colors duration-200"
  >
    <AiOutlineClose className="w-5 h-5" />
  </button>
                </div>

                <div className="flow-root">
                    <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                        <li className="py-3 sm:py-4">
                            <div className="flex items-center justify-between">
                                <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                                    {lastNotification?.title}
                                </p>
                                <div className="inline-flex items-center text-sm font-light text-gray-400 dark:text-white">
                                    <span>{formatDate(lastNotification?.created_at)}</span>
                                    <span className="mx-2">|</span>
                                    <span>{formatTime(lastNotification?.created_at)}</span>
                                </div>
                            </div>
                        </li>
                    </ul>
                </div>

                <div className="flex justify-end">
                    <p
                        onClick={() => {
                            setIsNotificationOpen(false);
                            navigate("notification/view");
                        }}
                        className="pt-4 text-sm font-medium text-primary hover:underline cursor-pointer"
                    >
                        View all
                    </p>
                    
                </div>
            </div>
        </>
    );
};

Header.propTypes = {
    collapsed: PropTypes.bool,
    setCollapsed: PropTypes.func,
};
