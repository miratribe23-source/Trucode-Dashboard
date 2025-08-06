import React, { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa";
import { HiDotsVertical } from "react-icons/hi";
import { Clientcardsection } from "./Clientcardsection";
import Clientinfo from "./Clientinfo";
import Clientlogtracker from "./Clientlogtracker";
import Pusher from "pusher-js";
import { updateCallSupportAPI } from "../../../api_services/callSupportService";
import Swal from "sweetalert2";
import { getMyLogCurrentClientAPI } from "../../../api_services/clientLogService";
import { viewCurrentProduct } from "../../../api_services/assignedProduct";
import { ClientsPickedCardSection } from "./ClientsPickedCardSection";


const ClientLog = () => {
  const [callSupportId, setCallSupportId] = useState();
  const [clientProductId, setClientProductId] = useState(null);
  const [callLogId, setCallLogId] = useState(null);
  const [clientId, setClientId] = useState(null);  
  const [clientInfo, setClientInfo] = useState(null);  
  const [currentLogInfo, setCurrentLogInfo] = useState(null);  
  const [callLogStatus, setCallLogStatus] = useState(null);
  const [notification, setNotification] = useState(null);
  const [showModal, setShowModal] = useState(false);
   const [refresh,setRefresh]=useState(false);;
  const [collapsedOne,setCollapsedOne]=useState(false);
   const [collapsedTwo,setCollapsedTwo]=useState(false);
   const [fetchLog,setFetchLog]=useState(false)

  const assignCallSupport = async() =>{
    const body = {
      'call_support_id': parseInt(callSupportId)
    }
    const resp = await updateCallSupportAPI(body, notification);
    if(resp.status===200){
      Swal.fire({
          icon: "success",
          title: "Updated Successfully!",
          text: `Assign the Log To You`,
          timer: 1500,
          showConfirmButton: true, // Adds a confirm button
          showCloseButton: true,   // Adds a close (X) button
          confirmButtonText: "OK"  // Custom text for the confirm button
      });
      setShowModal(false);
  }else{
    Swal.fire({
      icon: "error",
      title: "Update Failed!",
      confirmButtonColor: "#d33"
  });
  }
  window.location.reload();
  }

  const currentCallLogAPI =  async(id) => {
    const resp = await getMyLogCurrentClientAPI(id);
    setCurrentLogInfo(resp.data);
    const resp2 = await viewCurrentProduct(resp.data.client_product_id);
    setClientInfo(resp2);
    console.log("RESP 1", resp.data, "RESP 2", resp2);
  }

  useEffect(() => {
    const cs = JSON.parse(localStorage.getItem('call_support'));
    console.log("CS", cs.id);
    setCallSupportId(cs.id);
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
      setNotification(data.message);
      setShowModal(true);
      currentCallLogAPI(data.message);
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

// this is for  refreshing the components only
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



  // console.log("testing the client product id bro", clientProductId);
  console.log("*********************",callLogId)

  return (
    <div className="border-2 mt-3  bg-white p-6 rounded shadow-md"> 

      <div>
        <Clientinfo clientProductId={clientProductId} setClientProductId={setClientProductId} callLogId={callLogId} setCallLogId={setCallLogId}/>
        </div>
    <div className="flex flex-col lg:flex-row justify-between gap-6 p-6">
            <Clientcardsection clientProductId={clientProductId} setClientProductId={setClientProductId} callLogId={callLogId}  setRefresh={setRefresh} refresh={refresh} setCollapsedOne={setCollapsedOne} collapsedOne={collapsedOne} fetchLog={fetchLog} />

      <ClientsPickedCardSection  clientProductId={clientProductId} setClientProductId={setClientProductId} callLogId={callLogId} setCallLogId={setCallLogId} refresh={refresh} collapsedTwo={collapsedTwo} setCollapsedTwo={setCollapsedTwo} fetchLog={fetchLog} />

      <div className="w-full lg:w-[72%]"> 

      
        <Clientlogtracker clientProductId={clientProductId} fetchLog={fetchLog}  callLogId={callLogId}/>

      </div>

      {showModal && (
        
        <div className="modal-overlay fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="modal bg-white p-6 rounded shadow-md">
            <h3 className="text-lg font-semibold mb-4">Client name : {clientInfo?.client?.client_name}<span className=""></span></h3>
            <h3 className="text-lg font-semibold mb-4">QR Scanned ID : {notification}<span className=""></span></h3>
            <h3 className="text-lg font-semibold mb-4">Status : {currentLogInfo?.status}<span className=""></span></h3>
            <h3 className="text-lg font-semibold mb-4">Mobile no : {clientInfo?.department?.dpoc_mobile_number}<span className=""></span></h3>

            <button 
              className="mt-4 px-4 py-2 bg-primary text-white rounded" 
              onClick={() => assignCallSupport()}
            >
              Pick
            </button>
          </div>
        </div>
      )}
    </div>
    </div>
  );
};

export default ClientLog;
