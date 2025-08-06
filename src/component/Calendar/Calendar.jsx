import { useEffect, useState } from "react";
import { format, startOfYear, addMonths, startOfMonth,endOfMonth, startOfWeek, addDays, getDaysInMonth, isToday, isSameMonth } from "date-fns";
import { useNavigate } from "react-router-dom";
import { fetchCalenderCount } from "../../api_services/calenderService";
// import { startOfMonth,    format } from 'date-fns';




export function Card({ children, className, ...props }) {
    return (
      <div className={`border-2 border-gray-400 py-8 p-4 ${className}`} {...props}>
        {children}
      </div>
    );
  }
  
export function Button({ children, className, ...props }) {
    return (
      <button
        className={`bg-primary hover:bg-primary text-white font-semibold py-2 px-4 rounded-lg transition ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
  const counts={};
  counts.sv=9;
  counts.pv=5;



  export default function Calendar() {

    const [view, setView] = useState("year");
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [monthRange, setMonthRange] = useState({ start: null, end: null });
    const [calenderData,setCalenderData]=useState([])//set the api data from calender

const navigate=useNavigate();
    
    const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    useEffect(() => {
      const start = startOfMonth(selectedDate);
      const end = endOfMonth(selectedDate);
      const formattedRange = {
        start: format(start, 'yyyy-MM-dd'),
        end: format(end, 'yyyy-MM-dd'),
      };
    
      setMonthRange(formattedRange);
      console.log("Updated month range:", formattedRange);
    
      // Pass the correct range directly
      fetchCalenderData(formattedRange);
    }, [selectedDate]);
    



    const fetchCalenderData=async(formattedRange)=>{
      try {
        console.log("Hello Month Range before sending to the api okey--->",formattedRange)

      const response=await fetchCalenderCount(formattedRange);
      console.log("api response for calender",response)
      // setMonthRange({start: null, end: null })
      const dataByDate = {};
        response.data.forEach((item) => {
        dataByDate[item.date] = item; // e.g., '2025-06-04': { corrective_count: ..., ... }
      });
        setCalenderData(dataByDate); // store in state
        
      } catch (error) {
        console.log("api response after fail ",error)
      }
    }
    console.log("ewwwww",calenderData)
    
    const renderMiniMonth = (date) => {
      const start = startOfMonth(date);
      const daysInMonth = getDaysInMonth(date);
      const firstDay = start.getDay();
      return (
        <div className="grid grid-cols-7 text-xs gap-1">
          {weekDays.map((day) => (
            <div key={day} className="font-bold text-center">{day}</div>
          ))}
          {[...Array(firstDay)].map((_, i) => (
            <div key={"empty" + i}></div>
          ))}
          {[...Array(daysInMonth)].map((_, i) => (
            <div key={i} className="text-center">
              {format(addDays(start, i), "d")}
            </div>
          ))}
        </div>
      );
    };
  
    const renderYearView = () => {
      const startYear = startOfYear(selectedDate);
      const currentDate=new Date();
      console.log("CurrentDate",currentDate)

           return (
        <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow border border-gray-200">
          <h2 className="text-2xl font-bold text-center mb-4 border-b-2">
            {format(selectedDate, "yyyy")}
          </h2>
          <div className="grid grid-cols-3 gap-3   ">
          {[...Array(12)].map((_, i) => {
  const monthDate = addMonths(startYear, i); // ensure this is scoped per loop
  const checkSameMonth=isSameMonth(monthDate, currentDate);
  return ( 
    <Card
      key={i}
      // className={`p-4 cursor-pointer  ${checkSameMonth}? border-2 border-green-500`}
      className={`p-4 m-3 rounded-lg cursor-pointer border-2 ${checkSameMonth ? "border-[#3b82f6]" : "border-gray-100"} hover:border-gray-500`}


      onClick={() => {
        // setMonthRange({ start, end });
        setSelectedDate(monthDate);
        setView("month");
        // fetchCalenderData({ start, end }); // pass directly to avoid stale state
      }}
    >
      <div className={`text-center rounded-md font-semibold mb-2 border-2 ${checkSameMonth ? "bg-[linear-gradient(90deg,_hsla(217,100%,50%,1)_35%,_hsla(188,78%,69%,1)_100%)] text-white p-1 rounded":"border-[#4A5759] p-1"}`}>
        {format(monthDate, "MMMM")}
      </div>
      {renderMiniMonth(monthDate)}
    </Card>
  );
})}

          
          </div>
        </div>
      );
    };
    

 
















































    const renderMonthView = () => {
      const start = startOfMonth(selectedDate);
      const daysInMonth = getDaysInMonth(selectedDate);
      const firstDay = start.getDay();
    
      return (
        <div className=" bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow border border-gray-200">
          <h2 className="text-2xl font-bold text-center mb-4 border-b-2 ">
            {format(selectedDate, "MMMM yyyy")}
          </h2>
    
          <div className="grid grid-cols-7 text-center font-bold mb-2 bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow ">
            {weekDays.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>
    
          <div className="grid grid-cols-7  bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow ">
            {/* Empty slots for days before the 1st */}
            {[...Array(firstDay)].map((_, i) => (
              <div key={"empty" + i}></div>
            ))}
    
            {/* Render each day in month */}
            {[...Array(daysInMonth)].map((_, i) => {
              const currentDate = format(addDays(start, i), "yyyy-MM-dd");
              const countData = calenderData[currentDate];
    
              return (
                <Card
                  key={i}
                  className={`  shadow-md transition-shadow rounded-lg hover:shadow-lg h-37  w-32 mt-3 text-center cursor-pointer  text-sm font-medium text-gray-800 bg-[#F6F4F4]  hover:border-gray-700 
                    ${
  isToday(addDays(start, i)) ? "bg-blue-200" : ""
}
`}

                  onClick={() => {setSelectedDate(addDays(start, i));  }}
                >
                  <div className="flex justify-center mb-1 ">
                    <div className="flex flex-col items-center gap-1">
  <div
    className={`w-9 h-9 rounded-full p-2 shadow text-sm font-semibold flex items-center justify-center
      ${countData ? "bg-primary " : "text-gray-700 bg-white"}
      ${isToday(addDays(start, i)) ? "bg-white text-red-800  font-bold" : ""}
    `}
  >
    {format(addDays(start, i), "d")}
  </div>
            </div>       
                    
                  </div>


                  {/* corrective Ticket  */}

                    {
  countData?.corrective_count>0 &&(
       <button type="button" className=" mt-2 inline-flex items-center p-1 text-sm font-medium text-center text-black rounded-lg hover:bg-gray-300 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-gray-600 dark:hover:bg-gray-500 dark:focus:ring-gray-500"  onClick={() => navigate(`/ticket?date=${currentDate}`)}>
Corrective
<span className="inline-flex items-center justify-center w-4 h-4 ms-2 text-sm font-semibold text-blue-800 bg-blue-200 rounded-full">
{countData?.corrective_count ?? 0}
</span>
</button>

  )
}

{/* preventive count */}

{
   countData?.preventive_count > 0 && (
     <button type="button" className=" mt-2 inline-flex items-center p-1 text-sm font-medium text-center text-black rounded-lg hover:bg-gray-300 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-gray-600 dark:hover:bg-gray-500 dark:focus:ring-gray-500"  onClick={() => navigate(`/preventiveTickets?date=${currentDate}`)}>
Preventive
<span className="inline-flex items-center justify-center  w-4 h-4 ms-2 text-sm font-semibold text-blue-800 bg-blue-200 rounded-full">
{countData?.preventive_count ?? 0}
</span>
</button>

  )
}

                 
                </Card>
              );
            })}
          </div>
        </div>
      );
    };
    
    
    return (
      <div className="p-6">
        <div className="flex gap-4 mb-4">
          <Button onClick={() => setView("year")} className="px-4 py-2">Year</Button>
          {/* <Button onClick={() => setView("month")} className="px-4 py-2">Month</Button> */}
          {/* <Button onClick={() => setView("week")} className="px-4 py-2">Week</Button> */}
          {/* <Button onClick={() => { setSelectedDate(new Date()); setView("month"); }} className="px-4 py-2">Today</Button> */}
        </div>
        {view === "year" && renderYearView()}
        {view === "month" && renderMonthView()}
        {/* {view === "week" && renderWeekView()} */}
      </div>
    );
  }
