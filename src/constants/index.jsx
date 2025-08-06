import {
    FaHome,
    FaChartLine,
    FaFileAlt,
    FaTicketAlt,
    FaBox,
    FaPlusSquare,
    FaCog,
    FaShoppingBag,
    FaUserCheck,
    FaUserPlus,
    FaUsers,
    FaWrench,
    FaList,
    FaTools,
    FaBug,
    
} from "react-icons/fa";
import { VscChecklist } from "react-icons/vsc";
import DashboardPage from "../routes/dashboard/page";
import TechnicianPage from "../routes/technicians/page";
import SupportPage from "../routes/support/page";
import TicketsPage from "../routes/tickets/page";
import AmcServicePage from "../routes/amcServices/page";
import AmcStatusPage from "../routes/amcStatus/page";
import ClientPage from "../routes/clients/page";
import ProductLibraryPage from "../routes/productLibrary/page";
import CreateServicePage from "../routes/createServices/page";
import IssueLibraryPage from "../routes/issueLibrary/page";
import ClientLogPage from "../routes/clientLog/page";
import SupportClientLog from "../routes/supportLog/clientLog/page";
import MyLogsPage from "../routes/myLogs/page";
import ServiceHistoryPage from "../routes/serviceHistory/page";
import ReportPage from "../routes/reports/page";
import SettingsPage from "../routes/settings/page";
import GeneralLibrary from "../routes/generalLibrary/page";
import CreateTicketPage from "../routes/createTicket/page";
import Technicianadd from "../component/Technician/Technicianadd";
import ProfileImage from "@/assets/profile-image.jpg";
import ProductImage from "@/assets/product-image.jpg";
import { IoHomeOutline, IoTicketOutline } from "react-icons/io5";
import { FiTool } from "react-icons/fi";
import ViewClient from "../component/Client/ViewClient";
import Productadd from "../component/Product/Productadd";
import Productedit from "../component/Product/Productedit";
import PredefinedIssueAdd from "../component/pre-defined-issue/Predefinedissueadd";
import Clientadd from "../component/Client/Clientadd";
import Assigntechform from "../component/assignTechnician/Assigntechform";
import PredefinedissueView from "../component/pre-defined-issue/predefineissueView";
import Serviceadd from "../component/Service/Serviceadd";
import Serviceedit from "../component/Service/Serviceedit";
import Amcstatusdetail from "../component/Amcstatus/Amcstatusdetail";
import Amcpayment from "../component/Amcstatus/Amcpayment";
import ViewProduct from "../component/Product/ViewProduct";
import Mylog from "../routes/supportLog/Mylog/Mylog";
import AssignTechnicianTicketForm from "../component/CreateTicket/AssignTechnicianTicketForm";
import Viewticket from "../component/Ticket/Viewticket";
// import PreInstallTable from "../component/preInstallCheckList/PreInstallTable";
import CreatePreInstallChecklist from "../component/preInstallCheckList/CreatePreInstallChecklist";
import PreInstallPage from "../routes/preInstallCheckList/page";
import PreInstallTable from "../component/preInstallCheckList/PreInstallTable";
import PreServicePage from "../routes/preServiceCheckList/Page";
import CreatePreServiceChecklist from "../component/preServiceCheckList/CreatePreServiceChecklist";
import Viewmaintainancehistory from "../component/Ticket/Viewmaintainancehistory";
import MaintainacePage from "../routes/maintainaceplan/Page";
import PreventiveTicketPage from "../routes/preventiveTickets/Page"
import ChargablePlansPage from "../routes/chargablePlans/Page"
import ViewPreventiveHistory from "../component/PreventiveTicket/ViewPreventiveHistory";
import AddClientMain from "../component/Client/AddClientComponents/AddClientMain";
import EditClientMain from "../component/Client/EditClientComponents/EditClientMain";
import AllNotification from "../component/NotificationPanel/AllNotification";
import AddBranch from "../component/Client/AddBranchComponents/AddBranch"
import ViewTransition from "../component/pre-defined-issue/ViewTransition"
// IMPORT ICONS HERE
import AMCstatusIcon from "../assets/icons/AMCstatusIcon.png"
import clientIcon from "../assets/icons/clientIcon.png"
import ClientLogIcon from "../assets/icons/ClientLogIcon.png"
import createServiceIcon from "../assets/icons/createServiceIcon.png"
import GeneralVideoIcon from "../assets/icons/GeneralVideoIcon.png"
import MYLogIcon from "../assets/icons/MYLogIcon.png"
import planIcon from "../assets/icons/planIcon.png"
import preInstallChecklistIcon from "../assets/icons/preInstallChecklistIcon.png"
import ProductLiabararyIcon from "../assets/icons/ProductLiabararyIcon.png"
import reportIcon from "../assets/icons/reportIcon.png"
import ServiceHistoryIcon from "../assets/icons/ServiceHistoryIcon.png"
import settingIcon from "../assets/icons/settingIcon.png"
import ticketIcon from "../assets/icons/ticketIcon.png"
import tech from "../assets/icons/tecIcon.png"
import support  from "../assets/icons/sopportIcon.png"
import dashboard from "../assets/icons/dashboard.png"


// importing Latest icons 
import AMCStatusNewIcon from "../assets/NewIcons/AMCStatusNewIcon.png"
import ClientLogNewIcon from "../assets/NewIcons/ClientLogNewIcon.png"
import clientNewIcon from "../assets/NewIcons/clientNewIcon.png"
import createServiceNewIcon from "../assets/NewIcons/createServiceNewIcon.png"
import dashboardNewIcon from "../assets/NewIcons/dashboardNewIcon.png"
import GeneralVideoNewIcon from "../assets/NewIcons/GeneralVideoNewIcon.png"
import MYLOGNewIcon from "../assets/NewIcons/MYLOGNewIcon.png"
import preinstallchecklistNewIcon from "../assets/NewIcons/preinstallchecklistNewIcon.png"
import ProductLiabararyNewIcon from "../assets/NewIcons/ProductLiabararyNewIcon.png"
import reportNewIcon from "../assets/NewIcons/reportNewIcon.png"
import ServiceHistoryNewIcon from "../assets/NewIcons/ServiceHistoryNewIcon.png"
import settingNewIcon from "../assets/NewIcons/settingNewIcon.png"
import sopportNewIcon from "../assets/NewIcons/sopportNewIcon.png"
import technicianNewIcon from "../assets/NewIcons/technicianNewIcon.png"
import ticketNewIcon from "../assets/NewIcons/ticketNewIcon.png"
import chargableNewIcon from "../assets/NewIcons/chargableNewIcon.png"
import MaintainaceNewIcon from "../assets/NewIcons/MaintainaceNewIcon.png"
import issueLibraryNewIcon from "../assets/NewIcons/issueLibraryNewIcon.png"
import ViewIssue from "../component/pre-defined-issue/ViewIssue";
import CreateTransition from "../component/pre-defined-issue/CreateTransition";
import EditBranch from "../component/Client/AddBranchComponents/UpdateBranch";
import UpdateBranch from "../component/Client/AddBranchComponents/UpdateBranch";
import viewTechnicianSchedule from "../component/Technician/viewTechnicianSchedule";


export const adminNavLinks = [
    {
        label: "Dashboard",
        icon: dashboardNewIcon,
        path: "dashboard",
        element: DashboardPage,
        shouldDisplay: true
    },
    {
        label: "Technician",
        icon: technicianNewIcon,
        path: "technician",
        element: TechnicianPage,
        shouldDisplay: true

    },
    {
        label: "Support",
        icon: sopportNewIcon,
        path: "support",
        element: SupportPage,
        shouldDisplay: true

    },
    {
        label: "Add Technician",
        icon: technicianNewIcon,
        path:"technician/add",
        element: Technicianadd,
        shouldDisplay: false

    },

    {
        label: "Ticket",
        icon: ticketNewIcon,
        path: "ticket",
        element: TicketsPage,
        shouldDisplay: true

    },

    // Preventive tickets 

    {
        label: "Preventive Tickets",
        icon: ticketNewIcon,
        path: "preventiveTickets",
        element: PreventiveTicketPage,
        shouldDisplay: true

    },
{
        label: "Ticket",
        icon: ticketNewIcon,
        path: "createTicket",
        element: CreateTicketPage,
        shouldDisplay: false

    },

    {
        label: "Ticket",
        icon: ticketNewIcon,
        path: "/viewticket/:id",
        element: Viewticket,
        shouldDisplay: false

    },

    {
        label: "Ticket",
        icon: ticketNewIcon,
        path: "/viewmaintainace/:id",
        element: Viewmaintainancehistory,
        shouldDisplay: false

    },  
    // view preventive tickets
    {
        label: "Ticket",
        icon: ticketNewIcon,
        path: "/viewpreventive/:id",
        element: ViewPreventiveHistory,
        shouldDisplay: false

    },  
    
    {
        label: "Assign Ticket",
        icon: ticketNewIcon,
        path: "assignTechnicianToTicket/:id",
        element: AssignTechnicianTicketForm,
        shouldDisplay: false

    },

    // {
    //     label: "AMC Service",
    //     icon: FiTool,
    //     path: "Maintainance",
    //     element: AmcServicePage,
    //     shouldDisplay: true

    // },


    {
        label: "assign technician",
        icon: FiTool,
        path: "/assigntechnician",
        element: Assigntechform,
        shouldDisplay: false

    },
    
    {
        label: "AMC Status",
        icon: AMCStatusNewIcon,
        path: "AMCstatus",
        element: AmcStatusPage,
        shouldDisplay: true

    },
    {
        label: "AMC detail",
        icon: FaBox,
        path: "/AMCdetail/:id",
        element: Amcstatusdetail,
        shouldDisplay: false

    },
    {
        label: "AMC payment",
        icon: FaBox,
        path: "/amcpayment",
        element: Amcpayment,
        shouldDisplay: false

    },
    {
        label: "Client",
        icon: clientNewIcon,
        path: "client",
        element: ClientPage,
        shouldDisplay: true

    },
    {
        label: "Client",
        icon: FaFileAlt,
        path: "/clientadd",
        // element: Clientadd,
        element:AddClientMain,
        shouldDisplay: false
        
    },
    // this is for edit client
    {
        label: "Client",
        icon: FaFileAlt,
        path: "/client/edit/:id",
        // element: Clientadd,
        element:EditClientMain,
        shouldDisplay: false
        
    },
     
    {
        label: "View Client",
        icon: FaFileAlt,
        path: "/Viewclient/:id",
        element: ViewClient,
        shouldDisplay: false

    },

    {
        label: "Product library",
        icon: ProductLiabararyNewIcon,
        path: "Productlist",
        element: ProductLibraryPage,
        shouldDisplay: true

    },
    {
        label: "Product Add",
        icon: FaBox,
        path: "/productadd",
        element: Productadd,
        shouldDisplay: false

    },
    {
        label: "Product Add",
        icon: FaBox,
        path: "/productedit/:id",
        element: Productedit,
        shouldDisplay: false

    },  
    {
        label: "view Product",
        icon: FaCog,
        path: "/viewproduct/:id",
        element: ViewProduct,
        shouldDisplay: false

    },  
    {
        label: "General video",
        icon: GeneralVideoNewIcon,
        path: "video",
        element: GeneralLibrary,
        shouldDisplay: true

    },
    // {
    //     label: "Assign product List",
    //     icon: FaPlusSquare,
    //     path: "Assignproductlist",
    // },
    {
        label: "Create Services",
        icon: createServiceNewIcon,
        path: "service",
        element: CreateServicePage,
        shouldDisplay: true

        
    },
    {
        label: "add Services",
        icon: FaTools,
        path: "/addservice",
        element: Serviceadd,
        shouldDisplay: false

    },
    {
        label: "edit Services",
        icon: FaTools,
        path: "/editservice",
        element: Serviceedit,
        shouldDisplay: false

    },
    {
        label: "Issue library",
        icon: issueLibraryNewIcon,
        path: "issue",
        element: IssueLibraryPage,
        shouldDisplay: true

    },

    {
        label: "Issue library Add",
        icon: issueLibraryNewIcon,
        path: "/issueadd",
        element: PredefinedIssueAdd,
        shouldDisplay: false

    },
    {
        label: "Issue library View",
        icon: FaBug,
        path: "/viewissue/:id",
        element: PredefinedissueView,
        shouldDisplay: false

    },
    // {
    //     label: "Issue library Edit",
    //     icon: FaBug,
    //     // path: "/issueedit/:id",
    //     path: "/viewissue/:id",
    //     element: Predefinedissueedit,
    //     shouldDisplay: false

    // },
    {
        label: "Client log",
        icon: ClientLogNewIcon,
        path: "IssueLog",
        element: ClientLogPage,
        shouldDisplay: true

    },
    {
        label: "My logs",
        icon: MYLOGNewIcon,
        path: "mylog",
        element: MyLogsPage,
        shouldDisplay: true

    },
    {
        label: "Service History",
        icon: ServiceHistoryNewIcon,
        path: "servicehistory",
        element: ServiceHistoryPage,
        shouldDisplay: true

    },
    // pre installlation checklist and preservice checklist
    {
        label: "Pre Install Checklist",
        icon: preinstallchecklistNewIcon ,
        path: "PreInstall",
        element: PreInstallPage,
        shouldDisplay: true

    },
    {
        label: "create Checklist",
        icon: preinstallchecklistNewIcon,
        path: "/createpreInstallchecklist",
        element: CreatePreInstallChecklist,
        shouldDisplay: false

    },
    

    
    {
        label: "Pre Service Checklist ",
        icon: preinstallchecklistNewIcon,
        path: "PreService",
        element: PreServicePage,
        shouldDisplay: true

    },
    {
        label: "create pre service checklist",
        icon: preinstallchecklistNewIcon,
        path: "/createpreservicechecklist",
        element: CreatePreServiceChecklist,
        shouldDisplay: false

    },
    {
        label: "Maintainace plan",
        icon: MaintainaceNewIcon,
        path: "Maintainaceplan",
        element: MaintainacePage,
        shouldDisplay: true

    },
    // for chargable plan path
    {
        label: "Chargable plan",
        icon: chargableNewIcon,
        path: "ChargablePlans",
        element: ChargablePlansPage,
        shouldDisplay: true

    },
    {
        label: "Reports",
        icon: reportNewIcon,
        path: "reports",
        element: ReportPage,
        shouldDisplay: true

    },

        {
            label: "Settings",
            icon: settingNewIcon,
            path: "setting",
            element: SettingsPage,
            shouldDisplay: true

        },
        // Notification Panel
        
       {
            label: "AllNotification",
            icon: settingNewIcon,
            path: "notification/view",
            element: AllNotification,
            shouldDisplay: false

        },
           {
            label: "AddBranch",
            icon: settingNewIcon,
            path: "Viewclient/:clientId/add/branch/:id",
            element: AddBranch,
            shouldDisplay: false

        },
        {
            label: "AddBranch",
            icon: settingNewIcon,
            path: "issue/viewflow/:id",
            element: ViewIssue,
            shouldDisplay: false

        },
         {
            label: "AddBranch",
            icon: settingNewIcon,
            path: "/create/transition/:id",
            element: CreateTransition,
            shouldDisplay: false

        },
          {
            label: "AddBranch",
            icon: settingNewIcon,
            path: "/update/branch/:id",
            element: UpdateBranch,
            shouldDisplay: false

        },
        {
            label: "AddBranch",
            icon: settingNewIcon,
            path: "/viewTechnicianSchedules",
            element: viewTechnicianSchedule,
            shouldDisplay: false

        },
        {
            label: "viewTransition",
            icon: settingNewIcon,
             path: "/view/transition/:id",
            element: ViewTransition,
            shouldDisplay: false

        },
    
];

export const clientNavLinks = [
  
            {
                label: "Client log",
                icon: ClientLogNewIcon,
                path: "IssueLog",
                element: SupportClientLog,
                shouldDisplay: true

            },
            {
                label: "My logs",
                icon: MYLOGNewIcon,
                path: "mylog",
                element: Mylog,
                shouldDisplay: true

            },
   
   
            {
                label: "Settings",
                icon: settingNewIcon,
                path: "settings",
                element: SettingsPage,
                shouldDisplay: true

            },
    
];

export const technician = [
    {
        id: 1,
        name: "John snow",
        email: "tej@gmail.com",
        mobile: 2342432434,
        status: "Assign",
    },
    {
        id: 2,
        name: "John snow",
        email: "tej@gmail.com",
        mobile: 2342432434,

        status: "Assign",
    },
    {
        id: 3,
        name: "John snow",
        email: "tej@gmail.com",
        mobile: 2342432434,

        status: "Assign",
    },
    {
        id: 4,
        name: "John snow",
        email: "tej@gmail.com",
        mobile: 2342432434,
        status: "Not Assign",
    },
    {
        id: 5,
        name: "John snow",
        email: "tej@gmail.com",
        mobile: 2342432434,
        status: "Assign",
    },
    {
        id: 6,
        name: "John snow",
        email: "tej@gmail.com",
        mobile: 2342432434,
        status: "Assign",
    },
    {
        id: 7,
        name: "John snow",
        email: "tej@gmail.com",
        mobile: 2342432434,

        status: "Assign",
    },
    {
        id: 8,
        name: "John snow",
        email: "tej@gmail.com",
        mobile: 2342432434,
        status: "Assign",
    },
    {
        id: 9,
        name: "John snow",
        email: "tej@gmail.com",
        mobile: 2342432434,
        status: "Assign",
    },
    {
        id: 10,
        name: "John snow",
        email: "tej@gmail.com",
        mobile: 2342432434,

        status: "Not Assign",
    },
    {
        id: 11,
        name: "John snow",
        email: "tej@gmail.com",
        mobile: 2342432434,
        status: "Assign",
    },
    {
        id: 12,
        name: "John snow",
        email: "tej@gmail.com",
        mobile: 2342432434,

        status: "Not Assign",
    },
];
