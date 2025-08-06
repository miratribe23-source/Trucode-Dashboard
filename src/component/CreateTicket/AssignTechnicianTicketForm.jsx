import { Typography } from "@material-tailwind/react";
import React, { useState, useEffect, useRef } from "react";
import { IoIosArrowUp, IoIosArrowDown, IoMdAdd } from "react-icons/io";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import Pagination from "../UiComponents/Pagination";
import { BiExport } from "react-icons/bi";
import { getAllTicketsById } from "../../api_services/ticketService";
import { getAllTechnicianAPI, getAllTechniciansAndAssignAPI, getAllTechniciansNewAPI } from "../../api_services/technicianService";
import AssignTicketForm from "./AssignTicketForm";
import TicketView from "./TicketView";
import NewRedTicket from "../Ticket/ticketstaus/NewRedTicket";
import NewYellowTicket from "../Ticket/ticketstaus/NewYellowTicket";
import NewBlueTicket from "../Ticket/ticketstaus/NewBlueTicket";
const TECH_HEAD = [" Technician name", " Mobile no", "Service count", "Action"];
import { GrCaretNext } from "react-icons/gr";
import { GrCaretPrevious } from "react-icons/gr";

import { format, startOfYear, addMonths, startOfMonth,endOfMonth, startOfWeek, addDays, getDaysInMonth, isToday, isSameMonth, subMonths, isSameDay } from "date-fns";
import AssignFilters from "./AssignFilters";
import { useDispatch, useSelector } from "react-redux";
import { setDate,setSearch } from "../../store/ticket/assignTicketFilters";
import AssignTechnicianTicketSkeleton from "./AssignTechnicianTicketSkeleton";

const TABLE_ROWS = [
    {
        technicianName: "Rahul Sharma",
        mobileNo: "9876543210",
        printerModel: "HP LaserJet Pro MFP",
        serviceDateCount: 3,
        action: "Assign",
    },
    {
        technicianName: "Amit Kumar",
        mobileNo: "9123456789",
        printerModel: "Canon Pixma G2020",
        serviceDateCount: 5,
        action: "Assign",
    },
    {
        technicianName: "Priya Mehta",
        mobileNo: "9812345678",
        printerModel: "Epson EcoTank L3150",
        serviceDateCount: 2,
        action: "Assign",
    },
    {
        technicianName: "Vikas Gupta",
        mobileNo: "9871234560",
        printerModel: "Brother DCP-T520W",
        serviceDateCount: 4,
        action: "Assign",
    },
    {
        technicianName: "Anjali Verma",
        mobileNo: "9987654321",
        printerModel: "Ricoh SP 210",
        serviceDateCount: 1,
        action: "Assign",
    },
];

const ITEMS_PER_PAGE = 8;

export const AssignTechnicianTicketForm = () => {
    // State for priority dropdown
    const location = useLocation();
    const dispatch=useDispatch()
    const ticketNumber=location.pathname.split("/")[2];
    console.log("+++++++++++++++++++",ticketNumber );


    const [openAssignTechnicianForm, setOpenAssignTechnicianForm] = useState(false);
    const [technicianId, setTechnicianId] = useState();
    const [priority, setPriority] = useState("High");
    const [dropDownOpen, setIsDropDownOpen] = useState(false);
    const [techniciansData, setTechniciansData] = useState();
    const [searchQuery, setSearchQuery] = useState("");
    const priorityOptions = ["High", "Medium", "Low"];
    const [ticketData, setTicketData] = useState();
    const [currentPage, setCurrentPage] = useState(1);
    let [technicianHistory, setTechnicianHistory] = useState();
    const [openMenu, setOpenMenu] = useState(null); // Track which menu is open
  const [selectedDate, setSelectedDate] = useState(new Date());
   const [calenderData,setCalenderData]=useState([])//set the api data from calender
   const [clickedDate,setClickedDate]=useState();   
   const[DataNotification,setDataNotification]=useState({ticketNumber:ticketNumber,technicianName:""});;
    // Calculate total pages
    const totalPages = Math.ceil(TABLE_ROWS.length / ITEMS_PER_PAGE);
// all filters are getting here
const assignTechnicianFilterList=useSelector((state)=>state.assignToTechnicianFilter);
console.log("All Filters ====",assignTechnicianFilterList);
    // Get current page data
    const currentData = TABLE_ROWS.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

    const filteredPriority = priorityOptions.filter((item) => item.toLowerCase().includes(searchQuery.toLowerCase()));

    // State for area code dropdown
    const [areaCode, setAreaCode] = useState("+91");
    const [areaDropDownOpen, setAreaDropDownOpen] = useState(false);
    const [areaSearchQuery, setAreaSearchQuery] = useState("");
    const[searchItem,setSearchItem]=useState("")
    const areaCodes = ["77887", "57571", "75744", "666861", "787581"];
    const filteredAreaCodes = areaCodes.filter((code) => code.includes(areaSearchQuery));
    const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    

    const dropDownRef = useRef(null);
    const areaDropDownRef = useRef(null);

    const renderPreviousMonth=()=>{
        setSelectedDate((prev)=>subMonths(prev,1))

    }

     const renderNextMonth=()=>{ 
        setSelectedDate((prev)=>addMonths(prev,1))
    }

    // **************  this function is for when user selects a date **************************

           const handleSelectedDate=(date)=>{
            setClickedDate(date);
            console.log("clicked date---->",date)
            const formatedDate=format(new Date(date),"yyyy-MM-dd");
            dispatch(setDate(formatedDate));
           }
      
             


    const fetchData = async (id) => {
        try {
            const response = await getAllTicketsById(id);
            console.log("Response", response);
            let at = response.data?.assign_ticket;
            let th = [];
            at.forEach(element => {
                th.push(element.technician_id);
            });
            console.log("At",th);
            setTechnicianHistory(th);
            setTicketData(response.data);
        } catch (err) {
            console.log(err);
        }
    };
    const fetchTechnicians = async () => {
        try {
            let params={};
            if(assignTechnicianFilterList.pincode){
                params.technicians_area_pin_code=assignTechnicianFilterList.pincode;
            }
            
            if(assignTechnicianFilterList.search){
              params.search=assignTechnicianFilterList.search;
            }
            if(assignTechnicianFilterList.date){
                params.technician_service_date=assignTechnicianFilterList.date;
            }
            // const response = await getAllTechniciansAndAssignAPI(params);
            const response=await getAllTechniciansNewAPI(params)
            if (response.status == 200) {
                setTechniciansData( response.data.data);
            }
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropDownRef.current && !dropDownRef.current.contains(event.target)) {
                setIsDropDownOpen(false);
            }
            if (areaDropDownRef.current && !areaDropDownRef.current.contains(event.target)) {
                setAreaDropDownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(() => {
        if (location.pathname.split("/")[2]) {
            const id = location.pathname.split("/")[2];
            fetchData(id);
        }
    }, []);


    useEffect(() => {
        fetchTechnicians();
    }, [assignTechnicianFilterList,searchItem]);

     function Card({ children, className, ...props }) {
    return (
      <div className={` bg-white shadow-md rounded-lg  hover:shadow-lg transition-shadow            border-gray-400  p-2 m-0   ${className}`} {...props}>
        {children}
      </div>
    );
  }

  
  
 function Button({ children, className, ...props }) {
    return (
      <button
        className={`bg-primary hover:bg-primary text-white font-semibold py-2 px-4 rounded-lg transition ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }




    // this is render of month
    const renderMonthView = () => {
          const start = startOfMonth(selectedDate);
          const daysInMonth = getDaysInMonth(selectedDate);
          const firstDay = start.getDay();
          console.log("start -->",start);
          console.log("daysInMonth-->",daysInMonth);
          console.log("FirstDay-->",firstDay);
          console.log("mainDAte-->",selectedDate.getMonth()+1)
        
          return (
           <div className="box-border w-full  border-gray-200 rounded-lg p-6 shadow-[...] mr-3">

  <div className="flex flex-row justify-center w-full">
  <div className="flex flex-row items-center justify-between w-[50%] mb-4 px-4 py-2">
   
   <div className=" rounded-lg h-10 w-10 flex items-center justify-center bg-white">
  <GrCaretPrevious className="text-2xl text-primary cursor-pointer" onClick={renderPreviousMonth} />
</div>


    <h2 className="text-2xl font-bold text-center mb-0">
      {format(selectedDate, "MMMM yyyy")}
    </h2>

     <div className=" rounded-lg h-10 w-10 flex items-center justify-center bg-white">
  <GrCaretNext className="text-2xl text-primary cursor-pointer" onClick={renderNextMonth} />
</div>
  </div>
</div>

  

  {/* Weekday headers */}
  <div className="grid grid-cols-7 text-center font-bold mb-2">
    {weekDays.map((day) => (
      <div key={day} className="px-2">{day}</div>
    ))}
  </div>

  {/* Date grid */}
  <div className="grid grid-cols-7 gap-2">
    {[...Array(firstDay)].map((_, i) => (
      <div key={"empty" + i}></div>
    ))}

    {[...Array(daysInMonth)].map((_, i) => {
      const currentDate = format(addDays(start, i), "yyyy-MM-dd");
      const countData = calenderData[currentDate];
      const dateObj = addDays(start, i);

      return (
        <Card
          key={i}
          className="shadow-md transition-shadow rounded-lg hover:shadow-lg p-1 h-10 w-10 m-auto text-center text-sm font-medium cursor-pointer "
          
          onClick={() => setSelectedDate(dateObj)}
        >
          <div className="flex justify-center items-center h-full">
            <div
              className={`w-6 h-6  rounded-full flex items-center justify-center text-
                ${countData ? "bg-primary text-white " : "text-gray-700 bg-white font-bold"}
                ${isToday(dateObj) ? "bg-white text-purple-600  font-bold" : ""}
                ${isSameDay(clickedDate, dateObj) ? "text-red-600 font-semibold" : ""}              `}
              onClick={()=>handleSelectedDate(dateObj)}
            >
              {format(dateObj, "d")}
            </div>
          </div>
        </Card>
      );
    })}
  </div>
</div>

          );
        };

        console.log(";l;llllllllll",techniciansData)

    return (
        <div>
            <div className="p-2">
                {ticketData?.ticket_status == "Pending" ? (
                    <NewRedTicket ticket={ticketData} />
                ) : ticketData?.ticket_status == "Ongoing" ? (
                    <NewYellowTicket ticket={ticketData} />
                ) : ticketData?.ticket_status == "New Ticket" ? (
                    <NewBlueTicket ticket={ticketData} />
                ) : (
                    ""
                )}

                <div className="mt-6 flex w-full flex-col rounded-md bg-white shadow-2xl">
                    {/* <div className="flex w-full flex-col items-center gap-y-4 px-4 py-6 sm:flex-row sm:justify-between sm:gap-x-6">
                        <input
                            type="text"
                            placeholder="Search Technician"
                            className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary sm:w-80 md:w-96 lg:w-[400px]"
                            onChange={(e)=>handleSearch(e)}
                        />
                    </div> */}
                    {/* this is clender div */}
                    <div  >
                        <AssignFilters/>
                       
                        
       { renderMonthView()}


                    </div>
                    {/* this is clender div */}

                    <hr className="mx-2" />
                    <div className="mx-2 overflow-x-auto bg-white shadow-md rounded-lg mt-2">
                        <table className="w-full min-w-max table-auto text-center">
                            <thead>
                                <tr className="bg-gray-200">
                                    {TECH_HEAD.map((head) => (
                                        <th
                                            key={head}
                                            className="border-blue-gray-100 border-b p-4 text-sm font-medium"
                                        >
                                            <Typography
                                                variant="medium"
                                                color="black"
                                                className="font-medium"
                                            >
                                                {head}
                                            </Typography>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            {
  !techniciansData ? (
    <AssignTechnicianTicketSkeleton />
  ) : (
    <tbody>
      {techniciansData.map(({ id, full_name, mobile_number,service_count }, index) => {
        const isLast = index === techniciansData.length - 1;
        const rowClasses = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";

        const isReassign = technicianHistory?.includes(id);

        return (
          <tr key={index} className="border-blue-gray-50 border-b text-sm font-normal">
            <td className={rowClasses}>{full_name}</td>
            <td className={rowClasses}>{mobile_number}</td>
            <td className={rowClasses}>{service_count}</td>
            <td className={rowClasses}>
              <button
                onClick={() => {
                  setTechnicianId(id);
                  setOpenAssignTechnicianForm(true);
                  setDataNotification({ticketNumber:ticketNumber, technicianName:full_name})
                }}
                className={`rounded-md px-1 py-2 text-xs font-semibold ${
                  isReassign
                    ? "bg-red-200 text-red-500"
                    : "bg-green-200 text-green-500"
                }`}
              >
                {isReassign ? "Re-Assign" : "Assign"}
              </button>
            </td>
          </tr>
        );
      })}
    </tbody> 
  )
}

                            
                           
                        </table>
                    </div>

                    <div className="flex w-full items-end justify-end">
                        <Pagination
                            currentPage={1}
                            totalPages={1}
                        />
                    </div>
                </div>
            </div>
            <AssignTicketForm
                isOpen={openAssignTechnicianForm}
                setIsOpen={setOpenAssignTechnicianForm}
                technicianId={technicianId}
                setTechnicianId={setTechnicianId}
                DataNotification={DataNotification}
                setDataNotification={setDataNotification}
            />
        </div>
    );
};

export default AssignTechnicianTicketForm;
