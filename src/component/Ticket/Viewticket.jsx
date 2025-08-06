import React, { useEffect, useRef, useState } from "react";
import img from "../../assets/product-image.jpg";
import { CalendarIcon, ClockIcon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { FaFilePdf } from "react-icons/fa";
import { MdInfoOutline } from "react-icons/md";
import { getviewTickets } from "../../api_services/viewticket";
import { fielUrl } from "../../config/url";
import jsPDF from "jspdf";
import logo from "../../assets/Login-LOGO.png";
import instance from "../../config/api";
import { getFeedbackByTicketId } from "../../api_services/ticketService";
import Imageview from "../imageview/Imageview";
import { downloadServiceReport } from "../../api_services/download";
import LogFlow from "./LogFlow";
import NoDataFound from "../UiComponents/NoDataFound";

function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0"); // Ensure two-digit day
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Ensure two-digit month (Months are 0-based)
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
}

async function urlToBase64(url) {
    console.log("PRATIRAJ", url);
    const response = await instance({
        url: `${url}`,
        method: "GET",
    });

    const blob = await response.blob();

    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob); // returns base64 string with data prefix
    });
}

// Example:

const Viewticket = () => {
    
    const [ticketData, setTicketData] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const videoRef = useRef(null);
    const [showReplay, setShowReplay] = useState(false);

    const location = useLocation();
    const ticketId = location?.pathname?.split("/")?.[2];
    const topRef = useRef(null); // Reference for the top of the component
    console.log("TICKET DATA--->", ticketData);

    
  const handleEnded = () => {
    setShowReplay(true);
  };

 
const downloadPDF = async () => {
  try {
    const response = await downloadServiceReport(ticketId);

    const blob = new Blob([response.data], { type: 'application/pdf' });

    // Create a temporary URL
    const url = window.URL.createObjectURL(blob);

    // Create a temporary link and trigger download
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticket_${ticketId}.pdf`; // fallback filename
    document.body.appendChild(a);
    a.click();

    // Clean up
    a.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Download failed:", error);
  }
};

 

 

  const handleReplay = () => {
    videoRef.current.currentTime = 0;
    videoRef.current.play();
    setShowReplay(false);
  };
  
    const fetchviewticket = async () => {
        console.log("YTYTTYTTY", ticketId);
        try {
            const response = await getviewTickets(ticketId);
            setTicketData(response?.data); // Store the response data in the state
            console.log("branch", response?.data?.ticket);
        } catch (error) {
            console.log("Error fetching ticket:", error);
        }
    };

    const generatePDF = (data) => {
        if (!data) {
            console.log("No data available for PDF generation");
            return;
        }

        const doc = new jsPDF();

        // ====== HEADER SECTION ======
        const imgWidth = 30;
        const imgHeight = 20;
        const logoX = 165;
        const logoY = 1;

        // Add logo
        doc.addImage(logo, "PNG", logoX, logoY, imgWidth, imgHeight);

        doc.setFontSize(20);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(2, 152, 205); // RGB for #0298cd
        doc.text("Service Report", 105, 15, { align: "center" });

        // ====== DETAILS SECTION ======
        doc.setFontSize(12);
        const details = [
            { label: "Ticket ID", value: data?.ticket?.id },
            { label: "Visit Type ID", value: data?.ticket?.technician_report?.visit_type_id },
            { label: "Service Status", value: data?.ticket?.technician_report?.service_status },
            { label: "Spare Parts", value: data?.ticket?.technician_report?.spare_parts },
            { label: "Printer Running Hours", value: data?.ticket?.technician_report?.printer_running_hours },

            { label: "Kit Remaining Hours", value: data?.ticket?.technician_report?.kit_remaining_hours },
            { label: "Created At", value: new Date(data?.ticket?.technician_report?.created_at).toLocaleString() },
            { label: "Remarks", value: data?.ticket?.technician_report?.remarks },
            { label: "Signature", value: data?.ticket?.technician_report?.signature ? "Yes" : "No" },
        ];

        const xLeft = 20;
        const xRight = 110;
        let yPos = 30;
        const rowHeight = 20;
        const colWidth = 80;

        details.forEach((detail, index) => {
            const xPos = index % 2 === 0 ? xLeft : xRight;
            if (index % 2 === 0 && index !== 0) {
                yPos += rowHeight;
            }

            // Label
            doc.setFont("helvetica", "bold");
            doc.setTextColor(100); // gray label
            doc.text(`${detail.label}:`, xPos, yPos + 6);

            // Value
            doc.setFont("helvetica", "bold");
            doc.setTextColor(0); // black value
            let displayValue = detail.value || "N/A";

            if (displayValue.length > 40) {
                displayValue = displayValue.substring(0, 37) + "...";
            }

            doc.text(`${displayValue}`, xPos, yPos + 13);

            // Line after both columns
            if (index % 2 !== 0 || index === details.length - 1) {
                doc.setDrawColor(180); // light gray line
                doc.setLineWidth(0.3);
                doc.line(xLeft, yPos + 18, xRight + colWidth - 10, yPos + 18);
            }
        });

        // ====== FOOTER SECTION ======
        const signatureUrl = data?.ticket?.technician_report?.signature;

        // Draw footer background
        doc.setFillColor(63, 81, 181);
        doc.rect(0, 280, 210, 20, "F");

        // Footer text
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(10);
        doc.text(`Generated on: ${new Date().toLocaleString()}`, 70, 290);
        doc.text("Signature:", 140, 290);

        // Signature image
        if (img) {
            doc.addImage(img, "PNG", 160, 284, 35, 12);
        }

        // Save PDF
        doc.save("service-report.pdf");
    };

    const generatePDFClient = async (ticketId) => {
        try {
            const pdfBlob = await getFeedbackByTicketId(ticketId);

            const blob = new Blob([pdfBlob], { type: "application/pdf" });
            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "Client-feedback-report.pdf");
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error downloading feedback PDF:", error);
        }
    };

    useEffect(() => {

        const topElement = document.getElementById("top");
        if (topElement) {
            topElement.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        fetchviewticket();
    }, []);
    
    return (
        <div 
            id="top"
            className="flex justify-center m-4 bg-gray-200 rounded-md"
        >
            <div className="relative p-6 m-6 w-full max-w-5xl bg-white rounded-xl -lg">
                {/* Ticket Number */}
                <div
                    className={`absolute -top-6 left-0 z-10 rounded-b-lg px-16 py-3 font-bold text-white ${
                        ticketData?.ticket?.ticket_status === "Machine Replace"
                            ? "bg-[#fa8e40]"
                            : ticketData?.ticket?.ticket_status === "Closed"
                              ? "bg-[#54c104]"
                              : ticketData?.ticket?.ticket_status === "New"
                                ? "bg-primary"
                                : ticketData?.ticket?.ticket_status === "Ongoing"
                                  ? "bg-[#F9B806]"
                                  : ticketData?.ticket?.ticket_status === "Pending"
                                    ? "bg-[#d32f2f]"
                                    : "bg-gray-400"
                    }`}
                >
                    #{ticketId}
                </div>

                {/* Header */}
                <div className="flex justify-between items-start pt-10 pb-10 border-b">
                    <div>
                        <h2 className="mb-1 text-2xl font-bold underline underline-offset-2">{ticketData?.ticket?.client?.client_name}</h2>

                        <h2 className="mb-1 text-xl font-bold text-gray-800">{ticketData?.ticket?.client_product?.product?.product_name}</h2>
                        <p className="text-gray-600">Unique Code: {ticketData?.ticket?.unique_code}</p>
                    </div>
                    <button className="flex gap-3 px-4 py-3 text-sm font-semibold text-black rounded-lg border">
                        <MdInfoOutline size={20} /> {ticketData?.ticket?.issue?.issue_title}?
                    </button>
                </div>

                <div className="flex justify-between">
                    <div className="w-full max-w-[210px] border-r">
                        <div className="px-4 py-6 rounded-lg">
                            <div className="px-1 text-sm">
                                <p className="mb-2 font-semibold text-gray-400 text-md">Client Code</p>
                                <div className="flex items-center pb-2 space-x-2">
                                    <p className="font-bold text-gray-800 text-md">{ticketData?.ticket?.client_id}</p>
                                </div>
                            </div>
                            <div className="px-1 pt-4 text-sm">
                                <p className="mb-2 font-semibold text-gray-400 text-md">Branch </p>
                                <p className="mb-2 font-bold text-gray-800 text-md">{ticketData?.ticket?.branch?.branch_name} </p>
                            </div>
                            <div className="px-1 pt-4 text-sm">
                                <p className="mb-2 font-semibold text-gray-400 text-md">Department</p>
                                <p className="mb-2 font-bold text-gray-800 text-md">{ticketData?.ticket?.department?.department_name} </p>
                            </div>
                            <div className="px-1 pt-4 text-sm">
                                <p className="mb-2 font-semibold text-gray-400 text-md">POC Name / Mobile</p>
                                <p className="mb-2 font-bold text-gray-800 text-md">
                                    {ticketData?.ticket?.department?.dpoc_name} <br />
                                    {ticketData?.ticket?.department?.dpoc_mobile_number}{" "}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="w-full max-w-[800px] ">
                        {/* Ticket Details */}

                        <div className="grid grid-cols-2 gap-4 justify-center items-start px-4 py-6 border-b md:grid-cols-4">
                            <div className="px-1 text-sm border-r">
                                <p className="mb-2 font-semibold text-gray-400 text-md">Ticket Created Date</p>
                                <div className="flex items-center pb-2 space-x-2">
                                    <CalendarIcon className="w-5 h-5 text-gray-500" />
                                    <p className="font-bold text-gray-800 text-md">
                                        {new Date(ticketData?.ticket?.updated_at).toLocaleDateString("en-GB")}
                                    </p>
                                </div>
                                <div className="flex items-center pb-2 space-x-2">
                                    <ClockIcon className="w-5 h-5 text-gray-500" />
                                    <p className="font-bold text-gray-800 text-md">
                                        {new Date(ticketData?.ticket?.updated_at).toLocaleString("en-GB", {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                            hour12: true,
                                        })}
                                    </p>
                                </div>
                            </div>
                            <div className="px-1 text-sm border-r">
                                <p className="mb-2 font-semibold text-gray-400 text-md">Technician Accept</p>
                                <div className="flex items-center pb-2 space-x-2">
                                    <CalendarIcon className="w-5 h-5 text-gray-500" />
                                    <p className="font-bold text-gray-800 text-md">
                                        {ticketData?.ticket?.assign_ticket[ticketData?.ticket?.assign_ticket?.length - 1]?.ticket_accept_date
                                            ? ticketData?.ticket?.assign_ticket[ticketData?.ticket?.assign_ticket?.length - 1]?.ticket_accept_date
                                                  .split(" ")[0]
                                                  ?.split("-")
                                                  ?.reverse()
                                                  ?.join("/")
                                            : "-"}
                                    </p>
                                </div>
                                <div className="flex items-center pb-2 space-x-2">
                                    <ClockIcon className="w-5 h-5 text-gray-500" />
                                    <p className="font-bold text-gray-800 text-md">
                                        {ticketData?.ticket?.assign_ticket[ticketData?.ticket?.assign_ticket?.length - 1]?.ticket_accept_date
                                            ? new Date(
                                                  ticketData?.ticket?.assign_ticket[
                                                      ticketData?.ticket?.assign_ticket?.length - 1
                                                  ]?.ticket_accept_date,
                                              ).toLocaleString("en-GB", {
                                                  hour: "2-digit",
                                                  minute: "2-digit",
                                                  hour12: true,
                                              })
                                            : "-"}
                                    </p>
                                </div>
                            </div>

                            <div className="px-1 text-sm border-r">
                                <p className="mb-2 font-semibold text-gray-400 text-md">Work Start Date</p>

                                <div className="flex items-center pb-2 space-x-2">
                                    <CalendarIcon className="w-5 h-5 text-gray-500" />
                                    <p className="font-bold text-gray-800 text-md">
                                        {ticketData?.ticket?.start_time ? new Date(ticketData?.ticket?.start_time).toLocaleDateString("en-GB") : "-"}
                                    </p>
                                </div>
                                <div className="flex items-center pb-2 space-x-2">
                                    <ClockIcon className="w-5 h-5 text-gray-500" />
                                    <p className="font-bold text-gray-800 text-md">
                                        {ticketData?.ticket?.start_time
                                            ? new Date(ticketData?.ticket?.start_time).toLocaleTimeString("en-GB", {
                                                  hour: "2-digit",
                                                  minute: "2-digit",
                                                  hour12: true,
                                              })
                                            : "-"}
                                    </p>
                                </div>
                            </div>

                            <div className="px-1 text-sm border-r">
                                <p className="mb-2 font-semibold text-gray-400 text-md">Completed</p>
                                <div className="flex gap-1 items-center pb-2 space-x-2 font-semibold">
                                    <CalendarIcon className="pr-1 w-5 h-5 text-gray-500" />
                                    {ticketData?.logdata?.original[0]?.tickets[0]?.end_time
                                        ? formatDate(ticketData?.logdata?.original[0]?.tickets[0]?.end_time)
                                        : "-"}
                                </div>
                                <div className="flex gap-1 items-center pb-2 space-x-2 font-semibold">
                                    <ClockIcon className="w-5 h-5 text-gray-500" />
                                    {ticketData?.logdata?.original[0]?.tickets[0]?.end_time
                                        ? new Date(ticketData?.logdata?.original[0]?.tickets[0]?.end_time).toLocaleTimeString("en-GB", {
                                              hour: "2-digit",
                                              minute: "2-digit",
                                              hour12: true,
                                          })
                                        : "-"}{" "}
                                </div>
                            </div>
                        </div>

                        {/* Status & Technician */}
                        <div className="flex justify-between items-center px-4 pt-4 pb-8 mt-4 border-b">
                            <div>
                                <p className="font-semibold">Status</p>
                                <p> {ticketData?.ticket?.ticket_status}</p>
                            </div>
                            <div>
                                <p className="font-semibold">Technician</p>
                                <p>{ticketData?.ticket?.assign_ticket[ticketData?.ticket?.assign_ticket?.length - 1]?.technician?.full_name}</p>
                            </div>
                            {/* <select className="p-2 text-sm border">
                                <option>History</option>
                            </select> */}
                        </div>

                        {/* Error Log & Damaged Print Images */}
                        <div className="flex flex-col justify-between items-start px-4 mt-6">
                            <div className="flex gap-4 w-full">
                                <div className="flex gap-4 items-start px-2 w-full border-r-2">
                                    <div className="">
                                        <p className="mb-3 font-semibold">Printer Error Log Image</p>
                                        {ticketData?.logdata?.original[0].printer_error_log_image ? (
                                            <img
                                                src={`${fielUrl}${ticketData?.logdata.original[0].printer_error_log_image}`}
                                                alt="Error Log"
                                                className="w-36 h-24 rounded-lg"
                                                 onClick={() => setSelectedImage( `${fielUrl}${ticketData?.logdata.original[0].printer_error_log_image}`)}
                                            />
                                        ) : (
                                            <p className="text-gray-500">No image data available</p>
                                        )}{" "}
                                    </div>
                                </div>
                                <div className="flex gap-4 items-center px-2 w-full">
                                    <div className="">
                                        <p className="mb-3 font-semibold">Printer Damage Image</p>
                                        {ticketData?.logdata?.original[0].damage_print_image ? (
                                            <img
                                                src={`${fielUrl}${ticketData?.logdata.original[0].damage_print_image}`}
                                                alt="Error Log"
                                                className="w-36 h-24 rounded-lg"
                                                onClick={() => setSelectedImage( `${fielUrl}${ticketData?.logdata.original[0].damage_print_image}`)}
                                            />
                                        ) : (
                                            <p className="text-gray-500">No image data available</p>
                                        )}{" "}
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Steps */}
                        <div className="px-4 mt-6 space-y-4">
                             
                            <div className="">
                                <h2 className="font-bold">{ticketData?.logdata?.original?.issue_title}</h2>
                                <p className="font-normal">{ticketData?.logdata?.original?.issue_description}</p>
                            </div>

                           
                        </div>

                        <div className="flex gap-4 px-4 mt-6 w-full border-t">
                            <div className="flex gap-4 justify-start items-start mt-6">
                                
                                 <div className="">
      <p className="mb-3 font-semibold">Printer trouble shooting video</p>
      {ticketData?.ticket?.troubleshoot_video_or_image ? (
        <div className="relative w-[220px] h-[120px]">
          <video
            ref={videoRef}
            width="220"
            height="120"
            controls
            className="w-full h-full rounded-lg"
            onEnded={handleEnded}
          >
            <source
              src={`${fielUrl}${ticketData?.ticket?.troubleshoot_video_or_image}`}
              type="video/mp4"
            />
          </video>

          {showReplay && (
            <button
              onClick={handleReplay}
              className="flex absolute top-0 left-0 justify-center items-center w-full h-full font-bold text-white bg-black bg-opacity-60 rounded-lg"
            >
              Replay
            </button>
          )}
        </div>
      ) : (
        <p className="text-gray-500">No video data available</p>
      )}
                             </div>
                            </div>
                        </div>

                        {/* Service Details */}
                        <div className="w-full">
                            <div className="px-9 py-2 mt-4 mb-3 font-bold text-black bg-white rounded-t-lg border-b">Service details</div>
                            {(ticketData?.ticket?.ticket_status === "Closed" || ticketData?.ticket?.ticket_status === "Machine Replace") &&
                                ticketData?.ticket?.technician_report?.map((item, index) => (
                                    <div
                                        key={index}
                                        className="bg-blue-100"
                                    >
                                        <div className="flex flex-col gap-4 justify-between items-start px-4 py-4 mt-6">
                                            <div className="w-full">
                                                <p>Visit Number {index+1}</p>
                                            </div>
                                            <div className="flex gap-4 items-center border-t">
                                                <div>
                                                    <p className="">Printer Output image</p>
                                                    <img
                                                        src={`${fielUrl}${item?.printer_output_image}`}
                                                        alt="Damage Print Image"
                                                        className="w-36 h-24 rounded-lg"
                                                         onClick={() => setSelectedImage(`${fielUrl}${item?.printer_output_image}`)}
                                                    />
                                                </div>

                                                <div>
                                                    <div className="flex gap-1 items-center pb-2 space-x-2">
                                                        <CalendarIcon className="w-5 h-5 text-gray-500" />
                                                        {item?.created_at ? new Date(item?.created_at).toLocaleDateString("en-GB") : "-"}
                                                    </div>
                                                    <div className="flex gap-1 items-center pb-2 space-x-2">
                                                        <ClockIcon className="w-5 h-5 text-gray-500" />
                                                        {item?.created_at
                                                            ? new Date(item?.created_at).toLocaleTimeString("en-GB", {
                                                                  hour: "2-digit",
                                                                  minute: "2-digit",
                                                                  hour12: true,
                                                              })
                                                            : "-"}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex justify-between w-full">
                                              
                                                {/* <a
                                                    onClick={() => generatePDF(ticketData)}
                                                    className="flex items-center px-3 py-1 text-sm font-semibold text-black bg-white rounded-md border border-gray-300 cursor-pointer hover:bg-gray-100"
                                                >
                                                    <FaFilePdf className="mr-2 w-5 h-5 text-red-600" />
                                                    Service Report
                                                </a> */}

                                              
                                            </div>
                                        </div>
                                    </div>
                                ))}
                        </div>
                        <div className="p-3 mt-3 float-end">

                              {
                                                    ticketData?.ticket?.ticket_status==="Closed"&& (
                                                          <a
                                                    onClick={() => downloadPDF()}
                                                    className="flex items-center px-3 py-1 text-sm font-semibold text-black bg-white rounded-md border border-gray-300 cursor-pointer hover:bg-gray-100"
                                                >
                                                    <FaFilePdf className="mr-2 w-5 h-5 text-red-600" />
                                                    Technician Report
                                                </a>

                                                        
                                                    )
                                                }


                                               
                        </div>
                       
                    </div>

                   
                   
                    {selectedImage && (
        <Imageview
          imageSrc={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
                </div>
                {/*  ************************ this is the flow ********************************************* */}


               <div className="w-full h-[700px] mt-3 p-4 bg-white shadow-md rounded-md border overflow-y-auto">
  <h3 className="pb-2 mb-4 text-xl font-semibold text-gray-800 border-b">
    Activity Log
  </h3>

  {
    ticketData?.logdata?.original[0]?.steps?.length > 0 ? (
      <LogFlow logTracker={ ticketData?.logdata?.original[0]?.steps} />
    ) : (
      <NoDataFound />
    )
  }

</div>

                {/* Report Button */}

                <div className="mt-6 text-right">
                    <Link to="/viewmaintainace/:id">
                        <button className="px-6 py-2 text-white rounded-lg bg-primary">View maintainace history</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Viewticket;
