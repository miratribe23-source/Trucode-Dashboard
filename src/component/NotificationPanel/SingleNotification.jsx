 import React, { useState } from "react";
import { MdAccessTime } from "react-icons/md";
import { MdOutlineDoneOutline } from "react-icons/md";

function formatDate(timestamp) {
  const date = new Date(timestamp);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Month is 0-based
  const year = date.getFullYear();  return `${day}-${month}-${year}`; // Reverse format: DD-MM-YYYY
}

function formatTime(timestamp) {
  const date = new Date(timestamp);
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12 || 12; // Convert to 12-hour format
  const formattedMinutes = minutes.toString().padStart(2, '0'); // Ensure two-digit minutes
  return `${hours}:${formattedMinutes} ${ampm}`;
}

const SingleNotification = ({ type, label, title, message, user, created_at}) => {
  const [isVisible, setIsVisible] = useState(true); // control visibility with animation

  const labelColors = {
    "Joined New User": "bg-green-500",
    "Message": "bg-yellow-400",
    "Comment": "bg-purple-600",
    "Connect": "bg-cyan-500",
  };

  return (
<div
  className={`transition-all duration-500 ease-in-out overflow-hidden ${
    isVisible ? 'opacity-100 max-h-40' : 'opacity-0 max-h-0 pointer-events-none'
  } transform flex justify-between items-start p-4 border-b`}
>



      <div className="flex items-start gap-4">
        {/* Cross button */}
        <div className="hover:bg-[#D5D7DA] w-7 h-7 flex justify-center items-center rounded-[3px] p-[2px]">
          <button
            className="text-gray-400 p-2"
            onClick={() => setIsVisible(false)}
          >
            {/* <MdOutlineDoneOutline /> */}
          </button>
        </div>

        {/* Notification content */}
        <div>
          <span className={`text-xs text-white px-2 py-1 rounded ${labelColors[label]}`}>
            {label}
          </span>
          <h4 className="font-semibold text-gray-800 mt-2">{title}</h4>
          <p className="text-sm text-gray-600">{message}</p>
          <p className="text-sm text-red-500 mt-1">{user}</p>
        </div>
      </div>

      {/* Time */}
      <div className="text-xs text-gray-500 whitespace-nowrap">
        <div className="flex items-center justify-center">
          <MdAccessTime className="mr-2 text-[18px]" />
          <span> {formatDate(created_at)}</span> <span className="ml-2 mr-2">|</span> <span> {formatTime(created_at)}</span>
        </div>
      </div>
    </div>
  );
};

export default SingleNotification;
