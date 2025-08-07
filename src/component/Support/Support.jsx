import { useEffect, useState } from "react";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import { Typography } from "@material-tailwind/react";
import { IoMdAdd } from "react-icons/io";
import { BiExport } from "react-icons/bi";

import TechnicianSkeleton from "./Loaders/SupportSkeleton";
import Pagination from "../UiComponents/Pagination";
import SlidingTechnicianAdd from "./SupportAdd";
import SlidingTechnicianEdit from "./SupportEdit";
import NoDataFound from "../UiComponents/NoDataFound";

import { useDispatch, useSelector } from "react-redux";
import { setSupportData } from "../../store/supportSlice/supportSlice";
import { getAllSupportAPI } from "../../api_services/supportService";

const TABLE_HEADERS = ["Full Name", "Email", "Mobile", "Action"];

export default function Support() {
  const dispatch = useDispatch();
  // Always make sure supportData is an array
  const supportData = useSelector((state) =>
    Array.isArray(state.supports.data) ? state.supports.data : []
  );
  const [fetchingData, setFetchingData] = useState(false);
  const [currentSupportId, setCurrentSupportId] = useState(null);

  const [openAddSupport, setOpenAddSupport] = useState(false);
  const [openEditSupport, setOpenEditSupport] = useState(false);

  // Pagination and search
  const [pageInfo, setPageInfo] = useState({ currentPage: 1, totalPages: 1 });
  const [searchTerm, setSearchTerm] = useState("");
  const [customEntry, setCustomEntry] = useState(10);

  // Fetch supports data
  const fetchAllSupports = async () => {
    setFetchingData(true);
    const response = await getAllSupportAPI(customEntry, pageInfo, searchTerm);
    if (response.status === 200) {
      setPageInfo({
        currentPage: response.data.current_page || 1,
        totalPages: response.data.last_page || 1,
      });
      const rows = Array.isArray(response.data.data)
        ? response.data.data
        : [];
      dispatch(setSupportData({ data: rows }));
    } else {
      // fallback to empty array if unsuccessful call
      dispatch(setSupportData({ data: [] }));
    }
    setFetchingData(false);
  };

  useEffect(() => {
    fetchAllSupports();
    // eslint-disable-next-line
  }, [openAddSupport, openEditSupport, pageInfo.currentPage, customEntry, searchTerm]);

  const handleSearch = (e) => setSearchTerm(e.target.value);

  return (
    <div className="flex flex-col mt-4 w-full bg-white rounded-md shadow-2xl">
      {/* Toolbar */}
      <div className="flex flex-col gap-y-4 items-center px-4 py-6 w-full sm:flex-row sm:justify-between sm:gap-x-6">
        <input
          type="text"
          placeholder="Search Support"
          className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary sm:w-80 md:w-96 lg:w-[400px]"
          value={searchTerm}
          onChange={handleSearch}
        />

        <div className="flex flex-col gap-2 items-center w-full sm:w-auto sm:flex-row sm:gap-4">
          <select
            className="p-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary sm:w-auto"
            value={customEntry}
            onChange={(e) => setCustomEntry(parseInt(e.target.value))}
          >
            <option value="1">1</option>
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="30">30</option>
          </select>

          {/* Export Button */}
          <button className="flex gap-1 items-center px-4 py-2 w-full text-sm text-gray-500 bg-gray-200 rounded-md transition-all hover:shadow-xl sm:w-auto">
            <span className="font-bold">
              <BiExport size={15} />
            </span>
            Export
          </button>

          {/* Add Support Button */}
          <button
            className="flex gap-1 items-center px-4 py-2 w-full text-sm text-white rounded-md transition-all bg-primary hover:shadow-xl sm:w-auto"
            onClick={() => setOpenAddSupport(true)}
          >
            <span className="font-bold">
              <IoMdAdd size={15} />
            </span>
            Add Support
          </button>
        </div>
      </div>
      <hr className="mx-2" />

      {/* Table */}
      <div className="overflow-x-auto mx-2">
        <table className="w-full min-w-max text-left table-auto">
          <thead>
            <tr>
              {TABLE_HEADERS.map((head) => (
                <th key={head} className="p-4 border-b border-blue-gray-100">
                  <Typography
                    variant="medium"
                    color="black"
                    className="text-sm font-medium leading-none"
                  >
                    {head}
                  </Typography>
                </th>
              ))}
            </tr>
          </thead>
          {fetchingData ? (
            <tbody>
              <tr>
                <td colSpan={TABLE_HEADERS.length}>
                  <TechnicianSkeleton />
                </td>
              </tr>
            </tbody>
          ) : supportData.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={TABLE_HEADERS.length}>
                  <NoDataFound />
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {supportData.map(
                ({ id, call_support_name, email, mobile_number }, idx) => (
                  <tr
                    key={id || idx}
                    className="text-xs font-normal border-b border-blue-gray-50"
                  >
                    <td className="py-2 pl-4">{call_support_name}</td>
                    <td className="py-2 pl-4">{email}</td>
                    <td className="py-2 pl-4">{mobile_number}</td>
                    <td className="relative py-2 pl-4">
                      <button
                        onClick={() => {
                          setCurrentSupportId(id);
                          setOpenEditSupport(true);
                        }}
                        className="p-2 rounded-full transition hover:bg-gray-200"
                      >
                        <PencilSquareIcon className="w-4 h-4 text-gray-500" />
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          )}
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-end items-end w-full">
        <Pagination
          currentPage={pageInfo.currentPage}
          totalPages={pageInfo.totalPages}
          onPageChange={(page) => {
            setPageInfo((prev) => ({ ...prev, currentPage: page }));
          }}
        />
      </div>

      {/* Add/Edit Sliding Panels */}
      <SlidingTechnicianAdd
        isOpen={openAddSupport}
        setIsOpen={setOpenAddSupport}
      />
      <SlidingTechnicianEdit
        isOpen={openEditSupport}
        setIsOpen={setOpenEditSupport}
        currentSupportId={currentSupportId}
        setCurrentSupportId={setCurrentSupportId}
      />
    </div>
  );
}
