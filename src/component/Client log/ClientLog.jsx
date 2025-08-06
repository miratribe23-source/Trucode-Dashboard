import React, { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa";
import { HiDotsVertical } from "react-icons/hi";
import i1 from "../../assets/product-image.jpg"
import { Clientcardsection } from "./Clientcardsection";
import Clientinfo from "./Clientinfo";
import Clientlogtracker from "./Clientlogtracker";
import ClientLogFilters from "./ClientLogFilters";
import Pusher from "pusher-js";



const ClientLog = () => {
  const [callSupportId, setCallSupportId] = useState();
  const [clientProductId, setClientProductId] = useState(null);
  const [callLogId, setCallLogId] = useState(null);
  const [clientId, setClientId] = useState(null);  
  const [callLogStatus, setCallLogStatus] = useState(null);
  
  const [notification, setNotification] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [collapsed,setCollapsed]=useState(false);
     const [loader,setLoader]=useState(false);
   const[fetchLog,setFetchLog] = useState(false);




  useEffect(() => {
    // Request permission for notifications
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }

    // Initialize Pusher
    const pusher = new Pusher("eca8cff43226be7b7255", {
      cluster: "ap2",
      encrypted: true,
    });

    // Subscribe to the 'chat' channel
    const channel = pusher.subscribe("chat");

    // Listen for 'new-message' event
    channel.bind("new-message", (data) => {
      console.log("New Notification:", data);
      setNotification(data.message);
      setShowModal(true);

      if (Notification.permission === "granted") {
        new Notification("New Notification", { body: data.message });
      }
    });

    // Cleanup
    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, []);

  // this is for clientLog alert for fetching live data
  useEffect(() => {
    // Request permission for notifications
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }

    // Initialize Pusher
    const pusher = new Pusher("eca8cff43226be7b7255", {
      cluster: "ap2",
      encrypted: true,
    });

    // Subscribe to the 'chat' channel
    const channel = pusher.subscribe("client_log");

    // Listen for 'new-message' event
    channel.bind("clientlog.update", (data) => {
      setFetchLog((prev)=>!prev)
      console.log("&&&&&&&&&&&&&&&&&&&&&&&&&&&&&------->:", data);
 
    });

    // Cleanup
    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, []);


  return (
    <div className="">
            <ClientLogFilters/>


    
    <div className="flex flex-col lg:flex-row justify-between gap-6">

      <Clientcardsection clientProductId={clientProductId} setClientProductId={setClientProductId} callLogId={callLogId} setCallLogId={setCallLogId} clientId={clientId} setClientId={setClientId} callLogStatus={callLogStatus} setCallLogStatus={setCallLogStatus} setCollapsed={setCollapsed} collapsed={collapsed}  fetchLog={fetchLog}  />

      {/* <div className={`w-full lg:w-[70%] ${collapsed}? w-[100%]`}> */}
      <div className={`transition-all duration-500 ease-in-out w-full ${collapsed ? "lg:w-[100%]" : "lg:w-[70%]"}`}>


        <Clientinfo clientProductId={clientProductId} setClientProductId={setClientProductId} callLogId={callLogId} setCallLogId={setCallLogId} clientId={clientId} loader={loader}  />

        <Clientlogtracker clientProductId={clientProductId} setClientProductId={setClientProductId} callLogId={callLogId} setCallLogId={setCallLogId} clientId={clientId} setClientId={setClientId} callLogStatus={callLogStatus} setCallLogStatus={setCallLogStatus} setLoader={setLoader} loader={loader} fetchLog={fetchLog} />
        {/* <ClientSolvedIssue/> */}
      </div>
   
    </div>
    </div>
  );
};

export default ClientLog;
