import { Card, CardBody } from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { FaFileInvoiceDollar, FaCheckCircle, FaUserTie, FaClipboardList, FaTicketAlt, FaUsers, FaHourglassHalf, FaHandshake, FaShieldAlt, FaBan,FaTools  } from "react-icons/fa";
import { IoMdTime } from "react-icons/io";
import { LuTickets } from "react-icons/lu";

import { getAllCounts } from "../../api_services/dashboardServices";
import { TbReplace } from "react-icons/tb";
import { MdAutorenew } from "react-icons/md";
import { AiOutlineDollarCircle } from "react-icons/ai";
import { MdEngineering } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import Dashboardfilters from "./Dashboardfilters";
import { useDispatch } from "react-redux";
import { setTicketStatus } from "../../store/ticketSlice/ticketFilterSlice";

import { setAmcstatusForFilter } from "../../store/amcSlice/amcFilter";


const staticSections = [
    {
        title: "Tickets",
        items: [
            { title: "New Ticket", path:'ticket' ,new_ticket_count:"new_ticket_count",  value: "-" ,icon: FaTicketAlt, color: "bg-gradient-to-r from-indigo-500 to-indigo-400", iconColor: " bg-clip-text bg-gradient-to-r from-indigo-500 to-indigo-400" },
            { title: "On-Going Tickets",path:'ticket', ongoing_ticket_count:"ongoing_ticket_count", value: "-", icon: IoMdTime , color: "bg-gradient-to-r from-purple-500 to-purple-400", iconColor: " bg-clip-text bg-gradient-to-r from-purple-500 to-purple-400" },
            { title: "Pending Ticket", path:'ticket',pending_ticket_count:"pending_ticket_count", value: "-", icon: FaHourglassHalf, color: "bg-gradient-to-r from-red-500 to-red-400", iconColor: " bg-clip-text bg-gradient-to-r from-red-500 to-red-400" },
            { title: "Total Ticket Count", path:'ticket',total_ticket:"total_ticket", value: "-", icon: LuTickets, color: "bg-gradient-to-r from-primary to-blue-400", iconColor: " bg-clip-text bg-gradient-to-r from-primary to-blue-400" },
            { title: "Resolve Tickets", path:'ticket', closed_ticket_count:"closed_ticket_count", value: "-", icon: LuTickets, color: "bg-gradient-to-r from-green-500 to-green-400", iconColor: " bg-clip-text bg-gradient-to-r from-green-500 to-green-400" },
            { 
              title: "Machine Replace",
              path:'ticket',
              machine_replace_ticket_count: "machine_replace_ticket_count",
              value: "-",
              icon: TbReplace ,
              color: "bg-gradient-to-r from-teal-500 to-teal-400",
              iconColor: "bg-clip-text bg-gradient-to-r from-teal-500 to-teal-400"
            }
            
            
        ]
    },
    {
        title: "AMC",
        items: [
            { title: "Active AMC",active_amc_count:"active_amc_count",path:'AMCstatus', value: "-", icon: FaTools , color: "bg-gradient-to-r from-cyan-500 to-cyan-400", iconColor: " bg-clip-text bg-gradient-to-r from-cyan-500 to-cyan-400" },
            
            { title: "Under Warranty",under_warranty_count:"under_warranty_count", path:'AMCstatus', value: "-", icon: FaShieldAlt, color: "bg-gradient-to-r from-orange-500 to-orange-400", iconColor: " bg-clip-text bg-gradient-to-r from-orange-500 to-orange-400" },
            { title: "Expired AMC", amc_expired_count:"amc_expired_count",path:'AMCstatus', value: "-", icon: FaBan, color: "bg-gradient-to-r from-red-500 to-red-400", iconColor: " bg-clip-text bg-gradient-to-r from-pink-500 to-pink-400" },
            { title: "Renew Due",one_month_renew_due_count:"one_month_renew_due_count", path:'AMCstatus', value: "-", icon: MdAutorenew, color: "bg-gradient-to-r from-yellow-500 to-yellow-400", iconColor: " bg-clip-text bg-gradient-to-r from-pink-500 to-pink-400" },
            // { title: "Chargable Visits",chargable_count:"chargable_count", value: "-", icon: AiOutlineDollarCircle, color: "bg-gradient-to-r from-yellow-500 to-yellow-400", iconColor: " bg-clip-text bg-gradient-to-r from-pink-500 to-pink-400" }
        ]
    },
    {
        title: "Clients & Technicians",
        items: [
            { title: "Technicians", technician_count:"technician_count", path:'technician', value: "-", icon:MdEngineering, color: "bg-gradient-to-r from-orange-500 to-orange-400", iconColor: " bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-400" },
            { title: "Clients",clients_count:"clients_count", path:'client',value: "-", icon: FaUsers, color: "bg-gradient-to-r from-primary to-blue-400", iconColor: " bg-clip-text bg-gradient-to-r from-teal-500 to-teal-400" }
        ]
    }
];












const DashboardPage = () => {
  const navigate=useNavigate();
    const [countData,setCountData]=useState();
    const [updatedSections, setUpdatedSections] = useState([]); // Store updated data
    const dispatch=useDispatch();
    const [transition,setTransition]=useState(true);


    const updateSectionsWithAPIData = (staticSections, countData) => {
      return staticSections.map((section) => ({
        ...section,
        items: section.items.map((item) => {
          const matchingKey = Object.keys(item).find((prop) => countData[item[prop]] !== undefined);
          return {
            ...item,
            value: matchingKey ? countData[item[matchingKey]] : item.value,
          };
        }),
      }));
  };
  
    


      const fetchAllCount = async () => {
        try {
          const response = await getAllCounts();
          console.log("hello count data", response.data);
          setCountData(response.data);
          setTransition(false);
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      };

      useEffect(() => {
        fetchAllCount();
      }, []); // Run only once when component mounts

      useEffect(() => {
        if (countData) {
          setUpdatedSections(updateSectionsWithAPIData(staticSections, countData));
        }
      }, [countData]); // Run when countData updates      
 
    return (
     
        
        <div className="space-y-8 p-4">

    {
    
    (updatedSections?.length? updatedSections:staticSections)?.map((section, sectionIndex) => (
        <div key={sectionIndex} className="rounded-lg shadow-md p-6 bg-white animate-fade-in">
            {/* Section Title */}
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{section.title}</h2>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">  
                {section.items.map((item, index) => (
                    <Card key={index} className={`${item.color} text-white rounded-xl shadow-lg cursor-pointer transform transition-transform duration-300 hover:scale-105 animate-slide-up ` } 
                    onClick={() => {
                      if(item.title==="New Ticket"){
                        dispatch(setTicketStatus("New"))
                      }
                      // ${item.title==="Under Warranty"|| item.title==="Expired AMC"||item.title==="Renew Due"}

                      else if(item.title==="On-Going Tickets"){
                        dispatch(setTicketStatus("Ongoing"))
                      }
                      else if(item.title==="Pending Ticket"){
                        dispatch(setTicketStatus("Pending"))
                      }
                      else if(item.title==="Pending Ticket"){
                        dispatch(setTicketStatus("Pending"))
                      } 
                      else if(item.title==="Resolve Tickets"){
                        dispatch(setTicketStatus("Closed"))
                      } 
                      else if(item.title==="Resolve Tickets"){
                        dispatch(setTicketStatus("Closed"))
                      } 
                      
                      else if(item.title==="Machine Replace"){
                        dispatch(setTicketStatus("Machine Replace"))
                      } 
                      else if(item.title==="Total Ticket Count"){
                         dispatch(setTicketStatus(null))

                      } 
                      else if(item.title==="Active AMC"){
                        dispatch(setAmcstatusForFilter("active"))
                      }
                      else if(item.title==="Under Warranty"){
                         dispatch(setAmcstatusForFilter("under_warrenty"))
                      }
                       else if(item.title==="Expired AMC"){
                         dispatch(setAmcstatusForFilter("expired"))
                      }
                       else if(item.title==="Renew Due"){
                         dispatch(setAmcstatusForFilter("renewed"))
                      }
                      
                      
                      item.path && navigate(`/${item.path}`)}}
>
                      
                        <CardBody className="flex items-center py-10 space-x-2">
                            <div
                                 className={`p-3 shadow-lg rounded-full bg-opacity-20 bg-white 
                                 transform transition-all duration-700 ease-in-out 
                                 ${transition ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}>
                                <item.icon className={`text-4xl ${item.iconColor}`} />
                            </div>
                            
                        <div  className={`transform transition-all duration-700 ease-in-out ${
                              transition ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}>
                            <p className="text-3xl font-semibold ">{item.value}</p>
                             <p className="text-lg opacity-90">{item.title}</p>
                        </div>


                        </CardBody>
                    </Card>
                ))}
            </div>
        </div>
    ))}
</div>
    );
};

export default DashboardPage;
