import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import "material-tailwind/react/tailwind.css";
import { ThemeProvider } from "@/contexts/theme-context";
import Technician from "./component/Technician/Technician";
import Layout from "@/routes/layout";
import DashboardPage from "@/routes/dashboard/page";
import Login from "./component/login/Login";
import Technicianadd from "./component/Technician/Technicianadd";
import Register from "./component/login/Register";
import Technicianedit from "./component/Technician/Technicianedit";
import Client from "./component/Client/Client";
import Assignservice from "./component/maintanance/Assignservice";
import Clientadd from "./component/Client/Clientadd";
import Clientedit from "./component/Client/Clientedit";
import Setting from "./component/Setting/Setting";
import Service from "./component/Service/Service";
import Serviceadd from "./component/Service/Serviceadd";
import Serviceedit from "./component/Service/Serviceedit";
import AssignNewproduct from "./component/New-product/AssignNewproduct";
import Assignproductlist from "./component/New-product/Assignproductlist";
import Assignnewproductedit from "./component/New-product/Assignnewproductedit";
import Predefinedissue from "./component/pre-defined-issue/Predefinedissue";
import Predefinedissueadd from "./component/pre-defined-issue/Predefinedissueadd";
import IssueLog from "./component/issue-log/IssueLog";
import Maintainance from "./component/maintanance/Maintainance";
import Assignmaintainanca from "./component/maintanance/Assignmaintainanca";
import AMClist from "./component/AMC/AMClist";
import Payment from "./component/AMC/Payment";
import Product from "./component/Product/Product";
import Productadd from "./component/Product/Productadd";
import Productedit from "./component/Product/Productedit";
import Predefinedissueedit from "./component/pre-defined-issue/predefineissueView";
import Ticket from "./component/Ticket/Ticket";
import Assignticket from "./component/Ticket/Assginticket";
import { useContext, useEffect, useState } from "react";
import { adminNavLinks, clientNavLinks } from "./constants";
import { LoginContext } from "./contexts/loginContext";
import { Provider } from "react-redux";
import store from "./store/store";
import Notification from "./component/pusherNotification/Notification"
import 'leaflet/dist/leaflet.css';
import NotFoundPage from "./component/UiComponents/NotFoundPage";

function App() {
    const { userLoggedIn } = useContext(LoginContext);
    const [roleId, setRoleId] = useState();
    useEffect(() => {
        let role = localStorage.getItem("role");
        setRoleId(role);
    }, [userLoggedIn]);
    return (
        <Provider store={store} >
            <ThemeProvider storageKey="theme">
            <Router>
                
                <Routes>

                    <Route
                        path="/"
                        element={<Login />}
                    />
                   
                    {roleId && roleId == 1 ? (
                 <Route element={<Layout />}>
                 {adminNavLinks &&
                   adminNavLinks.map((navLink) => (
                     <Route key={navLink.path} path={navLink.path} element={<navLink.element />} />
                   ))}
               </Route>
                    ) : roleId == 2 ? (
                        <Route element={<Layout />}>
                        {clientNavLinks &&
                          clientNavLinks.map((navLink) => (
                            <Route key={navLink.path} path={navLink.path} element={<navLink.element />} />
                          ))}
                      </Route>
                    ) :  <Route
                    path="*"
                   element={<NotFoundPage/>}
                />}
                    <Route
                        path="*"
                        element={<NotFoundPage/>}
                    />
                 
                </Routes>
            </Router>
        </ThemeProvider>
        <Notification/>
        </Provider>
    );
}

export default App;
