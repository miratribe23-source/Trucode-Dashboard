import { useState } from "react";
import { PencilIcon } from "@heroicons/react/24/solid";
import {
  ArrowDownTrayIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import {
  Card,
  CardHeader,
  Typography,
  Button,
  CardBody,
  CardFooter,
  IconButton,
  Input,
} from "@material-tailwind/react";

const TECH_HEAD = [
  "Client Code",
  "Full Name",
  "Email",
  "Mobile",
  "Pin Code",
  "App Access",
  "Status",
  "Action",
];

const TABLE_ROWS = [
  { id: 1, name: "John Snow", email: "tej@gmail.com", mobile: 2342432434, status: "Assign", pincode: 1213 },
  { id: 2, name: "Arya Stark", email: "arya@gmail.com", mobile: 9876543210, status: "Assign", pincode: 4312 },
  { id: 3, name: "Sansa Stark", email: "sansa@gmail.com", mobile: 7654321098, status: "Assign", pincode: 7890 },
  { id: 4, name: "Tyrion Lannister", email: "tyrion@gmail.com", mobile: 8765432109, status: "Assign", pincode: 5678 },
  { id: 5, name: "Jaime Lannister", email: "jaime@gmail.com", mobile: 5432109876, status: "Assign", pincode: 3456 },
  { id: 6, name: "Bran Stark", email: "bran@gmail.com", mobile: 4321098765, status: "Assign", pincode: 2345 },
  { id: 7, name: "Daenerys Targaryen", email: "dany@gmail.com", mobile: 3210987654, status: "Assign", pincode: 1234 },
  { id: 8, name: "Cersei Lannister", email: "cersei@gmail.com", mobile: 2109876543, status: "Assign", pincode: 8901 },
  { id: 9, name: "Jon Snow", email: "jon@gmail.com", mobile: 1098765432, status: "Assign", pincode: 6789 },
  { id: 10, name: "Robb Stark", email: "robb@gmail.com", mobile: 987654321, status: "Assign", pincode: 4567 },
];

const ITEMS_PER_PAGE = 8;

export function AssignTicket() {
  const [currentPage, setCurrentPage] = useState(1);

  // Calculate total pages
  const totalPages = Math.ceil(TABLE_ROWS.length / ITEMS_PER_PAGE);

  // Get current page data
  const currentData = TABLE_ROWS.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <Card className="h-full w-full">
      <CardHeader floated={false} shadow={false} className="rounded-none">
        <div className="mb-4 flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Typography variant="h5" color="blue-gray">
              Technician list
            </Typography>
            
          </div>
          <div className="flex w-full shrink-0 gap-2 md:w-max">
            <div className="w-full md:w-72">
              <Input label="Search" icon={<MagnifyingGlassIcon className="h-5 w-5" />} />
            </div>
            <Button className="flex items-center gap-3" size="sm">
              <ArrowDownTrayIcon strokeWidth={2} className="h-4 w-4" /> Download
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardBody className="overflow-auto px-0">
        <table className="w-full min-w-max table-auto text-left">
          <thead>
            <tr>
              {TECH_HEAD.map((head) => (
                <th key={head} className="border-y border-blue-gray-100 bg-blue-gray-50/50 p-4">
                  <Typography variant="small" color="blue-gray" className="font-normal leading-none opacity-70">
                    {head}
                  </Typography>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentData.map(({ id, name, email, mobile, status, pincode }, index) => {
              const isLast = index === currentData.length - 1;
              const classes = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";

              return (
                <tr key={id}>
                  <td className={classes}>
                    <Typography variant="small" color="blue-gray" className="font-bold">
                      {id}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography variant="small" color="blue-gray" className="font-normal">
                      {name}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography variant="small" color="blue-gray" className="font-normal">
                      {email}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography variant="small" color="blue-gray" className="font-normal">
                      {mobile}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography variant="small" color="blue-gray" className="font-normal">
                      {pincode}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography variant="small" color="blue-gray" className="font-normal">
                      {status}
                    </Typography>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </CardBody>
      <CardFooter className="flex items-center justify-between border-t border-blue-gray-50  p-4">
        <Button
          variant="outlined"
          size="sm"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </Button>
        <div className="flex items-center gap-2">
          {[...Array(totalPages)].map((_, index) => (
            <IconButton
              key={index + 1}
              variant={currentPage === index + 1 ? "outlined" : "text"}
              size="sm"
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </IconButton>
          ))}
        </div>
        <Button
          variant="outlined"
          size="sm"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </Button>
      </CardFooter>
    </Card>
  );
}

export default AssignTicket;
