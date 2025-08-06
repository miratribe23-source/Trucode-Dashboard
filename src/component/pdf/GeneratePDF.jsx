import { jsPDF } from "jspdf";
import { FaFilePdf } from "react-icons/fa";

const generatePDF = (data) => {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text("Service Report", 20, 20);

  doc.setFontSize(12);
  doc.text(`Ticket ID: ${data.ticket_id}`, 20, 40);
  doc.text(`Visit Type ID: ${data.visit_type_id}`, 20, 50);
  doc.text(`Service Status: ${data.service_status}`, 20, 60);
  doc.text(`Spare Parts: ${data.spare_parts}`, 20, 70);
  doc.text(`Remarks: ${data.remarks}`, 20, 80);
  doc.text(`Printer Running Hours: ${data.printer_running_hours}`, 20, 90);
  doc.text(`Start Time: ${data.start_time}`, 20, 100);
  doc.text(`End Time: ${data.end_time}`, 20, 110);
  doc.text(`Total Work Hours: ${data.total_work_hours}`, 20, 120);
  doc.text(`Kit Remaining Hours: ${data.kit_remaining_hours}`, 20, 130);
  doc.text(`Created At: ${data.created_at}`, 20, 140);
  doc.text(`Updated At: ${data.updated_at}`, 20, 150);

  // Save the PDF
  doc.save("service_report.pdf");
};
