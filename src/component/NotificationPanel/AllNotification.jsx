import React, { useEffect, useState } from 'react'
import SingleNotification from './SingleNotification';
import NoNotification from '../UiComponents/NoNotification';
import { getAllNotifications } from '../../api_services/notificationAlertService';
import { useFavicon } from '@uidotdev/usehooks';
const AllNotification = () => {
  const [notifications,setNotifications]=useState(null);
  

  const  fetchAllAlertsFromServer= async()=>{
          try {
              const response=await getAllNotifications();
              console.log("not999",response.data)
              setNotifications(response.data.reverse());
              
  
              
          } catch (error) {
              
          }
      }
  //    const notifications = [
  //   {
  //     type: "success",
  //     label: "Joined New User",
  //     title: "New Registration: Finibus Bonorum et Malorum",
  //     message: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium",
  //     user: "Allen Deu",
  //     time: "24 Nov 2018 at 9:30 AM",
  //   },
  //   {
  //     type: "warning",
  //     label: "Message",
  //     title: "Darren Smith sent new message",
  //     message: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium",
  //     user: "Darren",
  //     time: "24 Nov 2018 at 9:30 AM",
  //   },
  //   {
  //     type: "comment",
  //     label: "Comment",  
  //     title: "Arin Ganshiram Commented on post",
  //     message: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium",
  //     user: "Arin Ganshiram",
  //     time: "24 Nov 2018 at 9:30 AM",
  //   },
  //   {
  //     type: "connect",
  //     label: "Connect",
  //     title: "Jullet Den Connect Allen Depk",
  //     message: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium",
  //     user: "Jullet Den",
  //     time: "24 Nov 2018 at 9:30 AM",
  //   },
  // ];

  useEffect(()=>{
    fetchAllAlertsFromServer();

  },[])
    
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-lg shadow  m-5 border  ">
        <h2 className="text-2xl font-bold p-4 border-b">NOTIFICATIONS</h2>
        {
            notifications?.length===0?(
                    <NoNotification/>
               
            ):(
                notifications?.map((n, index) => (
          <SingleNotification key={index} {...n} />
        ))

            )
        }
        
      </div>
    </div>
  )
      
}

export default AllNotification;
