import { useCallback, useEffect, useRef, useState } from "react";
import { EllipsisVerticalIcon, PencilSquareIcon } from "@heroicons/react/24/solid";
import { Typography } from "@material-tailwind/react";
import { IoMdAdd } from "react-icons/io";
import { BiExport } from "react-icons/bi";
import Pagination from "../UiComponents/Pagination";
import { useDispatch, useSelector } from "react-redux";

import { setVideoData } from "../../store/videoSlice/videoSlice";
import { getAllVideosAPI } from "../../api_services/videoServices";
import VideoSkeleton from "./loaders/VideoSkeleton";
import { fielUrl } from "../../config/url";
import VideoAdd from "./VideoAdd";
import VideoEdit from "./VideoEdit";
import debounce from "lodash.debounce";
import { TrashIcon } from "lucide-react";
import Swal from "sweetalert2";
import { deleteVideoAPI } from "../../api_services/videoServices";

const TECH_HEAD = ["Name", "Description", "Action"];


const TABLE_ROWS = [
    { name: "John Snow", email: "tej@gmail.com", mobile: 2342432434, status: "Assigned", pincode: 1213, appAccess: true },
    { name: "Arya Stark", email: "arya@gmail.com", mobile: 9876543210, status: "Not Assigned", pincode: 4312, appAccess: false },
    { name: "Sansa Stark", email: "sansa@gmail.com", mobile: 7654321098, status: "Assigned", pincode: 7890, appAccess: true },
    { name: "Tyrion Lannister", email: "tyrion@gmail.com", mobile: 8765432109, status: "Not Assigned", pincode: 5678, appAccess: false },
    { name: "Jaime Lannister", email: "jaime@gmail.com", mobile: 5432109876, status: "Assigned", pincode: 3456, appAccess: true },
    { name: "Bran Stark", email: "bran@gmail.com", mobile: 4321098765, status: "Not Assigned", pincode: 2345, appAccess: false },
    { name: "Daenerys Targaryen", email: "dany@gmail.com", mobile: 3210987654, status: "Assigned", pincode: 1234, appAccess: true },
    { name: "Cersei Lannister", email: "cersei@gmail.com", mobile: 2109876543, status: "Not Assigned", pincode: 8901, appAccess: false },
    { name: "Jon Snow", email: "jon@gmail.com", mobile: 1098765432, status: "Assigned", pincode: 6789, appAccess: true },
    { name: "Robb Stark", email: "robb@gmail.com", mobile: 987654321, status: "Not Assigned", pincode: 4567, appAccess: false },
];

const ITEMS_PER_PAGE = 8;

export function VideoList() {
    const topScrollRef = useRef(null);
    const bottomScrollRef = useRef(null);
    const tableWrapperRef = useRef(null);
    const [scrollWidth, setScrollWidth] = useState("100%");

    const dispatch = useDispatch();
    const videoData = useSelector((state) => state.videos.data);
    const [currentPage, setCurrentPage] = useState(1);
    const [fetchingData, setFetchingData] = useState(false);
    const [currentVideoId, setCurrentVideoId] = useState();

    const [openAddVideo, setOpenAddVideo] = useState(null);
    const [openEditVideo, setOpenEditVideo] = useState(null);
    const [searchTerm, setSearchTerm] = useState(null);

    // Calculate total pages
    const totalPages = Math.ceil(TABLE_ROWS.length / ITEMS_PER_PAGE);

    // Get current page data
    const currentData = TABLE_ROWS.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

    const HandleChangeSearchTerm = (event) => {
        console.log("serach term is hree -->", event.target.value);
        setSearchTerm(event.target.value);
    };

    const handleSearch = useCallback((query) => {
        if (debounce.current) clearTimeout(debounce.current);
        debounce.current = setTimeout(() => {
            getAllVideosAPI(query).then((res) => {
                dispatch(setVideoData({ data: res.data }));
            });
        });
    });

const handleDelete = async (id) => {
    // Show SweetAlert2 confirmation dialog
    const result = await Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'No, cancel!',
        reverseButtons: true
    });

    // If confirmed, proceed to delete
    if (result.isConfirmed) {
        try {
            const response = await deleteVideoAPI(id);
            if (response.status === 200) {
                fetchAllVideos();
                Swal.fire({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    icon: "success",
                });
            } else {
                Swal.fire({
                    title: "Error!",
                    text: "Error deleting video.",
                    icon: "error",
                });
            }
        } catch (error) {
            Swal.fire({
                title: "Error!",
                text: "Error deleting video.",
                icon: "error",
            });
        }
    } else {
        // User cancelled, do nothing or optionally show a message
        // Swal.fire('Cancelled', 'Your file is safe :)', 'info');
    }
};
    const fetchAllVideos = async () => {
        setFetchingData(true);
        const response = await getAllVideosAPI();
        if (response.status == 200) {
            dispatch(setVideoData({ data: response.data }));
        }
        setFetchingData(false);
    };
    useEffect(() => {
        fetchAllVideos();
    }, [openAddVideo, openEditVideo]);
    useEffect(() => {
        handleSearch(searchTerm);
    }, [searchTerm]);

    useEffect(() => {
        if (tableWrapperRef.current) {
            setScrollWidth(tableWrapperRef.current.scrollWidth);
        }
    }, []);

    return (
        <div className="flex flex-col mt-4 w-full bg-white rounded-md shadow-2xl">
            <div className="flex flex-col gap-y-4 items-center px-4 py-6 w-full sm:flex-row sm:justify-between sm:gap-x-6">
                <input
                    type="text"
                    placeholder="Search Video"
                    className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary sm:w-80 md:w-96 lg:w-[400px]"
                    onChange={HandleChangeSearchTerm}
                />

                <div className="flex flex-col gap-2 items-center w-full sm:w-auto sm:flex-row sm:gap-4">
                    {/* Dropdown for selecting records */}
                    <select className="p-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary sm:w-auto">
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

                    {/* Add Video Button */}
                    <button
                        className="flex gap-1 items-center px-4 py-2 w-full text-sm text-white rounded-md transition-all bg-primary hover:shadow-xl sm:w-auto"
                        onClick={() => {
                            setOpenAddVideo(true);
                        }}
                    >
                        <span className="font-bold">
                            <IoMdAdd size={15} />
                        </span>
                        Add Video
                    </button>
                </div>
            </div>
            <hr className="mx-2" />

            <div className="overflow-x-auto mx-2">
                {/* Top scroll bar */}

                {/* Top Scrollbar */}
                <div
                    className="overflow-x-auto h-5"
                    ref={topScrollRef}
                    onScroll={(e) => {
                        if (bottomScrollRef.current) {
                            bottomScrollRef.current.scrollLeft = e.target.scrollLeft;
                        }
                    }}
                >
                    <div style={{ width: scrollWidth }} />
                </div>
                {/* Actual scroll container */}
                <div
                    className="overflow-x-auto"
                    ref={bottomScrollRef}
                    onScroll={(e) => {
                        if (topScrollRef.current) {
                            topScrollRef.current.scrollLeft = e.target.scrollLeft;
                        }
                    }}
                >
                    <div ref={tableWrapperRef}>
                        <table className="w-full min-w-max text-left table-auto">
                            <thead>
                                <tr>
                                    {TECH_HEAD.map((head) => (
                                        <th
                                            key={head}
                                            className="p-4 border-b border-blue-gray-100"
                                        >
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
                            {!videoData && fetchingData ? (
                                <VideoSkeleton />
                            ) : (
                                <>
                                    {videoData?.length <= 0 && !fetchingData ? (
                                        "No Data Found"
                                    ) : (
                                        <tbody>
                                            {videoData &&
                                                videoData?.map(
                                                    ({ id, video_name, video_description, video_thumbnail, video_file, status }, index) => {
                                                        const isLast = index === currentData.length - 1;
                                                        const classes = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";

                                                        return (
                                                            <tr
                                                                key={index}
                                                                className="text-xs font-normal border-b border-blue-gray-50"
                                                            >
                                                                <td className="py-2 pl-4">{video_name}</td>
                                                                <td className="py-2 pl-4">{video_description}</td>
                                                                {/* <td className="py-2 pl-4">{video_thumbnail}</td>
                                                        <td className="py-2 pl-4">
                                                            <a href={`${fielUrl}${video_file}`} target="_blank">Link</a>
                                                        </td>

                                                        <td className="py-2 pl-4">
                                                            {status == "active" ? (
                                                                <span className="px-2 py-1 text-xs font-semibold text-green-500 bg-green-200 rounded-md">
                                                                    {" "}
                                                                    {status}
                                                                </span>
                                                            ) : (
                                                                <span className="px-2 py-1 text-xs font-semibold text-yellow-500 bg-red-200 rounded-md">
                                                                    {" "}
                                                                    {status}
                                                                </span>
                                                            )}
                                                        </td> */}

                                                                <td className="relative py-2 pl-4">
                                                                    <button
                                                                        // onClick={() => setOpenMenu(openMenu === index ? null : index)}
                                                                        onClick={() => {
                                                                            setCurrentVideoId(id);
                                                                            setOpenEditVideo(true);
                                                                        }}
                                                                        className="p-2 rounded-full transition hover:bg-gray-200"
                                                                    >
                                                                        <PencilSquareIcon className="w-4 h-4 text-gray-500" />
                                                                    </button>

                                                                    <button
                                                                        onClick={() => handleDelete(id)}
                                                                        className="p-2 rounded-full transition hover:bg-gray-200"
                                                                    >
                                                                        <TrashIcon className="w-4 h-4 text-gray-500" />
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        );
                                                    },
                                                )}
                                        </tbody>
                                    )}
                                </>
                            )}
                        </table>
                    </div>
                </div>
            </div>
            <div className="flex justify-end items-end w-full">
                <Pagination
                    currentPage={1}
                    totalPages={1}
                />
            </div>
            <VideoAdd
                isOpen={openAddVideo}
                setIsOpen={setOpenAddVideo}
            />
            <VideoEdit
                isOpen={openEditVideo}
                setIsOpen={setOpenEditVideo}
                currentVideoId={currentVideoId}
                setCurrentVideoId={setCurrentVideoId}
            />
            {/* <SlidingVideoAdd
                isOpen={openAddVideo}
                setIsOpen={setOpenAddVideo}
            />
             <SlidingVideoEdit
                isOpen={openEditVideo}
                setIsOpen={setOpenEditVideo}
                currentVideoId={currentVideoId} 
                setCurrentVideoId={setCurrentVideoId}   
            /> */}
        </div>
    );
}

export default VideoList;
