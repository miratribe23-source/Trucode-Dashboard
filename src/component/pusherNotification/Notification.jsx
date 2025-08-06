import React, { useEffect, useState } from "react";
import Pusher from "pusher-js";
import Swal from "sweetalert2";

function App() {
  const [notification, setNotification] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Request notification permission
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }

    // Initialize Pusher
    const pusher = new Pusher("eca8cff43226be7b7255", {
      cluster: "ap2",
      encrypted: true,
    });

    // Subscribe to notifications channel
    const channel = pusher.subscribe("admin");

    // Listen for NewNotification event
    channel.bind("admin-notification", (data) => {
      setNotification(data.message);
      setShowModal(true);

      // Show browser notification if permission is granted
      if (Notification.permission === "granted") {
        new Notification("Notification", { body: data.message });
      }

      // Show SweetAlert notification
      Swal.fire({
        text: data.message,
        icon: "success",
        draggable: true,
      }).then(() => {
        setShowModal(false); // Close modal after SweetAlert
      });
    });

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, []);

  return (
    <div>
      {/* <h2>Notification System</h2> */}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>New Message</h3>
            <p>{notification}</p>
            <button onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>
      )}

      {/* Modal Styling */}
      <style>
        {`
          .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .modal {
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.2);
            text-align: center;
            width: 300px;
          }
          .modal button {
            margin-top: 10px;
            padding: 8px 15px;
            background: #007bff;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
          }
        `}
      </style>
    </div>
  );
}

export default App;
