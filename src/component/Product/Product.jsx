import { useCallback, useEffect, useRef, useState } from "react";
import { EllipsisVerticalIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/solid";
import { ArrowDownTrayIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Card, CardHeader, Typography, Button, CardBody, CardFooter, IconButton, Input, Switch } from "@material-tailwind/react";
import { Link, useNavigate } from "react-router-dom";
import { IoAdd } from "react-icons/io5";
import { IoMdAdd } from "react-icons/io";
import { BiExport } from "react-icons/bi";
import { EyeIcon } from "lucide-react";

import ProductSkeleton from "./Loaders/ProductSkeleton";
import Pagination from "../UiComponents/Pagination";
import pro from "../../assets/product-image.jpg";
import { setProductsData } from "../../store/productSlice/productSlice";
import { useDispatch, useSelector } from "react-redux";
import { getAllProductsAPI } from "../../api_services/productService";
import { fielUrl } from "../../config/url";
// import ViewProduct from "./ViewProduct";
import NoDataFound from "../UiComponents/NoDataFound"
const TECH_HEAD = ["Product Title", "Machine Type", "Product Image", "Technical Specification", "Created At", "Action"];
function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0"); // Ensure two-digit day
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Ensure two-digit month (Months are 0-based)
    const year = date.getFullYear();
  
    return `${day}-${month}-${year}`;
  }
export function Product() {

     const topScrollRef = useRef(null);
     const bottomScrollRef = useRef(null);
     const tableWrapperRef = useRef(null);
     const [scrollWidth, setScrollWidth] = useState("100%");
    const [pageInfo,setPageInfo]=useState({currentPage:"",totalPages:"",});;    
    const[customEntry,setCustomEntry]=useState(null)
    const navigate=useNavigate()
    const dispatch = useDispatch();
    const productImage = pro;
    const debounceRef = useRef();
    const [openMenu, setOpenMenu] = useState(null); // Track which menu is open
    const [fetchingData, setFetchingData] = useState(false);
    const productData = useSelector((state) => state?.products?.data?.data);
    const [searchTerm, setSearchTerm] = useState(""); // State for search term

    // Calculate total pages

    // Get current page data
    
    const handleChangeSearchTerm = (event) => {
        const value = event.target.value;
        setSearchTerm(value);
    };
    const fetchAllProducts = async () => {
        setFetchingData(true);
        const response = await getAllProductsAPI(pageInfo,customEntry,searchTerm);
        if (response.status == 200) {

            dispatch(setProductsData({ data: response.data.data }));
            setPageInfo({currentPage:response.data.data.current_page,totalPages:response.data.data.last_page});
        }
        setFetchingData(false);
    };

    useEffect(() => {
        fetchAllProducts();
    }, [pageInfo.currentPage,customEntry,searchTerm]);

    // useEffect(() => {
    //     handleSearch(searchTerm);
    // }, [searchTerm, handleSearch]);
    
     useEffect(() => {
            if (tableWrapperRef.current) {
              setScrollWidth(tableWrapperRef.current.scrollWidth);
            }
          }, []);
          console.log("customentyr",customEntry)
    return (
        <div className="mt-4">
            <div className="flex flex-col w-full bg-white rounded-md shadow-2xl">
                <div className="flex flex-col gap-y-4 items-center px-4 py-6 w-full sm:flex-row sm:justify-between sm:gap-x-6">
                    <input
                        type="text"
                        placeholder="Search Product"
                        className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary sm:w-80 md:w-96 lg:w-[400px]"
                        onChange={handleChangeSearchTerm} // Call the function to handle search term change
                    />

                    <div className="flex flex-col gap-2 items-center w-full sm:w-auto sm:flex-row sm:gap-4">
                        {/* Dropdown for selecting records */}
                        <select className="p-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary sm:w-auto" onChange={(e)=>setCustomEntry(Number(e.target.value))}>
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

                        {/* Add Product Button */}
                        <Link to="/productadd">
                            <button className="flex gap-1 items-center px-4 py-2 w-full text-sm text-white rounded-md transition-all bg-primary hover:shadow-xl sm:w-auto">
                                <span className="font-bold">
                                    <IoMdAdd size={15} />
                                </span>
                                Add Product
                            </button>
                        </Link>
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

  <tbody>
    {fetchingData && !productData ? (
      <tr>
        <td colSpan={TECH_HEAD.length}>
          <ProductSkeleton />
        </td>
      </tr>
    ) : productData?.length <= 0 ? (
      <tr>
        <td colSpan={TECH_HEAD.length}>
          <div className="flex justify-center items-center w-full">
            <NoDataFound />
          </div>
        </td>
      </tr>
    ) : (
      productData?.map(
        ({
          id,
          product_type,
          product_name,
          created_at,
          product_image,
          special_feature,
        }, index) => {
          const isLast = index === productData.length - 1;
          const classes = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";

          return (
            <tr key={index} className="text-xs font-normal border-b border-blue-gray-50">
              <td className="px-3 py-2 cursor-pointer" onClick={() => navigate(`/viewproduct/${id}`)}>
                {product_name}
              </td>
              <td className="px-3 py-2">{product_type?.product_type_name}</td>
              <td className="px-3 py-2">
                <img
                  src={(product_image && `${fielUrl}${product_image}`) || productImage}
                  alt=""
                  className="h-12 w-23"
                />
              </td>
              <td className="px-3 py-2">
                {special_feature
                  ? special_feature.length > 30
                    ? `${special_feature.slice(0, 30)}...`
                    : special_feature
                  : "-"}
              </td>
              <td className="px-3 py-2">{formatDate(created_at.split("T")[0])}</td>
              <td className="relative px-3 py-2 text-center">
                <div className="flex gap-2 justify-center items-center">
                  <Link to={`/productedit/${id}`} className="p-2 rounded-full transition hover:bg-gray-200">
                    <PencilSquareIcon className="w-4 h-4 text-gray-500" />
                  </Link>
                </div>
              </td>
            </tr>
          );
        }
      )
    )}
  </tbody>
</table>

                    </div>
                    </div>
                </div>
                <div className="flex justify-end items-end w-full">
                    <Pagination
                        currentPage={pageInfo.currentPage}
                        totalPages={pageInfo.totalPages}
                        onPageChange={(page)=>
                        setPageInfo(prev=>({
                          ...prev,
                          currentPage:page
                        }))

                        }
                    />
                </div>
            </div>
        </div>
    );
}

export default Product;
