 import React, { useEffect, useState } from 'react'
import { getAllTechniciansAndAssignAPI, getAllTechniciansNewAPI } from '../../api_services/technicianService';
 import { Typography } from '@material-tailwind/react';
 import { format, startOfYear, addMonths, startOfMonth,endOfMonth, startOfWeek, addDays, getDaysInMonth, isToday, isSameMonth, subMonths, isSameDay } from "date-fns";
 import { GrCaretNext } from "react-icons/gr";
 import { GrCaretPrevious } from "react-icons/gr";
import ViewTechnicianScheduleFilter from './ViewTechnicianScheduleFilter';
import NoDataFound from '../UiComponents/NoDataFound';
 const viewTechnicianSchedule = () => {
  const TECH_HEAD = [" Technician name", " Mobile no", "Service count",];
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const [technicianData,setTechniciansData]=useState([])
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [clickedDate,setClickedDate]=useState(); 
    const [filter,setFilter]=useState({search:"", technician_service_date:"",technicians_area_pin_code:""});
    const [calenderData,setCalenderData]=useState([])//set the api data from calender

    function formatDateToYMD(dateInput) {
  const date = new Date(dateInput);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-based
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

    const handleSelectedDate=(dateObj)=>{
      const date=formatDateToYMD(dateObj)
       setFilter((prev) => ({
  ...prev,
  technician_service_date: date,
}));
setClickedDate(dateObj)

    }
    const fetchTechnicians = async () => {
          try {

              const response = await getAllTechniciansNewAPI(filter);
              if (response.status == 200) {
                  setTechniciansData( response.data.data);
              }
          } catch (err) {
              console.log(err);
          }
      };

      const renderPreviousMonth=()=>{
              setSelectedDate((prev)=>subMonths(prev,1))
      
          }
      
           const renderNextMonth=()=>{ 
              setSelectedDate((prev)=>addMonths(prev,1))
          }
      




  function Card({ children, className, ...props }) {
    return (
      <div className={` bg-white shadow-md rounded-lg  hover:shadow-lg transition-shadow            border-gray-400  p-2 m-0   ${className}`} {...props}>
        {children}
      </div>
    );
  }

  // this is render of month
      const renderMonthView = () => {
            const start = startOfMonth(selectedDate);
            const daysInMonth = getDaysInMonth(selectedDate);
            const firstDay = start.getDay();
          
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
  



         useEffect(() => {
  fetchTechnicians();
}, [filter]);  



   return (
     <div>
      <ViewTechnicianScheduleFilter setFilter={setFilter}/>

      <div>
        {renderMonthView()}
      </div>
        {/* <div className="mx-2 overflow-x-auto bg-white shadow-md rounded-lg mt-2"> */}
        <div className="h-[500px] overflow-y-auto bg-white shadow-md rounded-lg mt-2 mx-2">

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

  {!technicianData ? (
    // Show skeleton while loading
    <tbody>
      <tr>
        <td colSpan={TECH_HEAD.length}>
          <AssignTechnicianTicketSkeleton />
        </td>
      </tr>
    </tbody>
  ) : technicianData.length > 0 ? (
    // Show table rows
    <tbody>
      {technicianData.map(({ id, full_name, mobile_number, service_count }, index) => {
        const isLast = index === technicianData.length - 1;
        const rowClasses = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";

        return (
          <tr key={id} className="border-blue-gray-50 border-b text-sm font-normal">
            <td className={rowClasses}>{full_name}</td>
            <td className={rowClasses}>{mobile_number}</td>
            <td className={rowClasses}>{service_count}</td>
          </tr>
        );
      })}
    </tbody>
  ) : (
    // Show "No Data Found" if list is empty
    <tbody>
      <tr>
        <td colSpan={TECH_HEAD.length}>
          <NoDataFound />
        </td>
      </tr>
    </tbody>
  )}
</table>

                    </div>
     </div>
   )
 }
 
 export default viewTechnicianSchedule
 