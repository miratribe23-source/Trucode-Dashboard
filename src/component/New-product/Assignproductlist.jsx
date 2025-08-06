import React, { useMemo, useState } from "react";
import { FaEdit, FaPencilAlt, FaTrash } from "react-icons/fa";
import { Link, Outlet, useNavigate } from 'react-router-dom';
export const clients = [
    { name: "Alic3r334e Johnson" },
    { name: "Bob Smith" },
    { name: "Charlie Davis" },
    { name: "Diana Wilson" },
    { name: "Ethan Brown" },
    { name: "Fiona Clarke" },
    { name: "George Miller" },
    { name: "Hannah Lewis" },
    { name: "Ian Walker" },
    { name: "Julia Adams" },
    { name: "Kevin Harris" },
    { name: "Laura Martin" },
];
export const clientsaddress = [
    { name: "sectior-1" },
    { name: "sectior-2" },

];

export const AMCSTATUS = [
    {
        id: 1,
        cname: "John snow",
        printermodal: "H9Trucode® LC2000 Laser650",
        purchasedate: "02-05-2024",

        warrantystatus: "In Warranty",
        address: "sector-1",

    },
    {
        id: 2,
        cname: "John snow",
        printermodal: "H9Trucode® LC2000 Laser650",
        purchasedate: "02-05-2024",

        warrantystatus: "In Warranty",
        address: "sector-1",


    },
    {
        id: 3,
        cname: "John snow",
        printermodal: "H9Trucode® LC2000 Laser650",
        purchasedate: "02-05-2024",

        warrantystatus: "In Warranty",
        address: "sector-1",


    },
    {
        id: 4,
        cname: "John snow",
        printermodal: "H9Trucode® LC2000 Laser650",
        purchasedate: "02-05-2024",

        warrantystatus: "In Warranty",
        address: "sector-1",


    },
    {
        id: 5,
        cname: "John snow",
        printermodal: "H9Trucode® LC2000 Laser650",
        purchasedate: "02-05-2024",

        warrantystatus: "In Warranty",
        address: "sector-1",

    },
    {
        id: 6,
        cname: "John snow",
        printermodal: "H9Trucode® LC2000 Laser650",
        purchasedate: "02-05-2024",

        warrantystatus: "In Warranty",
        address: "sector-1",

    },
    {
        id: 7,
        cname: "John snow",
        printermodal: "H9Trucode® LC2000 Laser650",
        purchasedate: "02-05-2024",

        warrantystatus: "In Warranty",
        address: "sector-1",

    },
];


export const service = [
    { name: "Alice Johnson" },
    { name: "Bob Smith" },
    { name: "Charlie Davis" },
    { name: "Diana Wilson" },
    { name: "Ethan Brown" },
    { name: "Fiona Clarke" },
    { name: "George Miller" },
    { name: "Hannah Lewis" },
    { name: "Ian Walker" },
    { name: "Julia Adams" },
    { name: "Kevin Harris" },
    { name: "Laura Martin" },
];


const Assignproductlist = () => {

    const [isOpenClient, setIsOpenClient] = React.useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const [isOpenClientadd, setIsOpenClientadd] = React.useState(false);
    const [searchQueryclientadd, setSearchQueryclientadd] = useState('');

    const [productList, setProductList] = useState(AMCSTATUS);
    const [rowsLimit] = useState(10);
    const [rowsToShow, setRowsToShow] = useState(productList.slice(0, rowsLimit));
    const [customPagination, setCustomPagination] = useState([]);
    const [totalPage] = useState(Math.ceil(productList?.length / rowsLimit));
    const [currentPage, setCurrentPage] = useState(0);



    const toggleDropdown = () => setIsOpenClient(!isOpenClient);
    const toggleDropdownclientadd = () => setIsOpenClientadd(!isOpenClientadd);

    const handleSearchChange = (e) => setSearchQuery(e.target.value);
    const handleSearchChangeclientadd = (e) => setSearchQueryclientadd(e.target.value);
    // Filter clients based on search query
    const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(searchQuery.toLowerCase())
    );



    const filteredClientadd = clientsaddress.filter(client =>
        client.name.toLowerCase().includes(searchQueryclientadd.toLowerCase())
    );

    const nextPage = () => {
        const startIndex = rowsLimit * (currentPage + 1);
        const endIndex = startIndex + rowsLimit;
        const newArray = AMCSTATUS.slice(startIndex, endIndex);
        setRowsToShow(newArray);
        setCurrentPage(currentPage + 1);
    };
    const changePage = (value) => {
        const startIndex = value * rowsLimit;
        const endIndex = startIndex + rowsLimit;
        const newArray = AMCSTATUS.slice(startIndex, endIndex);
        setRowsToShow(newArray);
        setCurrentPage(value);
    };
    const previousPage = () => {
        const startIndex = (currentPage - 1) * rowsLimit;
        const endIndex = startIndex + rowsLimit;
        const newArray = AMCSTATUS.slice(startIndex, endIndex);
        setRowsToShow(newArray);
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        } else {
            setCurrentPage(0);
        }
    };
    useMemo(() => {
        setCustomPagination(
            Array(Math.ceil(productList?.length / rowsLimit)).fill(null)
        );
    }, []);
    return (
        <>

            <div className="pt-0 pb-4">

                <div className='flex justify-between gap-14'>
                    <div className="flex flex-row gap-8">
                        <div>
                            <button
                                id="dropdownDefaultButton"
                                onClick={toggleDropdown}
                                data-dropdown-toggle="dropdown"
                                className="text-white bg-[#0808085e] mb-2 hover:bg-[#0808085e] focus:ring-4 focus:outline-none focus:ring-blue-300 
                            font-medium rounded-lg text-md px-2 py-2.5  text-center inline-flex items-center dark:bg-primary dark:hover:bg-[#0808085e] dark:focus:ring-blue-800"
                                type="button"
                            >
                                Select Client
                                <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
                                </svg>
                            </button>

                            {isOpenClient && (
                                <div id="dropdown" className="z-10 absolute  bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44 dark:bg-gray-700">

                                    <input
                                        type="text"
                                        placeholder="Search"
                                        value={searchQuery}
                                        onChange={handleSearchChange}
                                        className="px-2 py-2 w-full text-sm text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-gray-600 rounded-t-lg focus:outline-none"
                                    />
                                    <ul className="py-3 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
                                        {filteredClients.length > 0 ? (
                                            filteredClients.slice(0, 5).map((client, index) => (
                                                <li key={index}>
                                                    <a href="#" className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
                                                        {client.name}
                                                    </a>
                                                </li>
                                            ))
                                        ) : (
                                            <li>
                                                <span className="block px-2 py-2 text-gray-500">Not found</span>
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            )}
                        </div>

                        <div>
                            <button
                                id="dropdownDefaultButton"
                                onClick={toggleDropdownclientadd}
                                data-dropdown-toggle="dropdown"
                                className="text-white bg-[#0808085e] mb-2 hover:bg-[#0808085e] focus:ring-4 focus:outline-none focus:ring-blue-300 
                            font-medium rounded-lg text-md px-2 py-2.5  text-center inline-flex items-center dark:bg-primary dark:hover:bg-[#0808085e] dark:focus:ring-blue-800"
                                type="button"
                            >
                                Select Client Address
                                <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
                                </svg>
                            </button>

                            {isOpenClientadd && (
                                <div id="dropdown" className="z-10 absolute  bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44 dark:bg-gray-700">

                                    <input
                                        type="text"
                                        placeholder="Search"
                                        value={searchQueryclientadd}
                                        onChange={handleSearchChangeclientadd}
                                        className="px-2 py-2 w-full text-sm text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-gray-600 rounded-t-lg focus:outline-none"
                                    />
                                    <ul className="py-3 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
                                        {filteredClientadd.length > 0 ? (
                                            filteredClientadd.slice(0, 5).map((client, index) => (
                                                <li key={index}>
                                                    <a href="#" className="block px-2 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
                                                        {client.name}
                                                    </a>
                                                </li>
                                            ))
                                        ) : (
                                            <li>
                                                <span className="block px-2 py-2 text-gray-500">Not found</span>
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="flex gap-8">
                        <Link to="/Assignproductlist/Assignnewproducts">
                            <button type="submit" className="text-white bg-primary hover:bg-primary focus:ring-4 focus:outline-none focus:ring-primary font-medium rounded-lg text-md px-5 py-2.5 text-center dark:bg-primary dark:hover:bg-[#0808085e] dark:focus:ring-blue-800">Assign Product</button>
                        </Link>
                    </div>
                </div>
            </div>


            <div className="card bg-white flex items-center justify-center">
                <div className="w-full px-2">

                    <div className="w-full overflow-x-scroll md:overflow-auto max-w-7xl mt-2">
                        <table className="w-full text-sm text-left rtl:text-right text-gray-600">
                            <thead>
                                <tr className="bg-[#222E3A]/[6%]">
                                    <th className="py-3 px-3 text-[#212B36] font-bold">Client code</th>
                                    <th className="py-3 px-3 text-[#212B36] font-bold">Client Name</th>
                                    <th className="py-3 px-3 text-[#212B36] font-bold">Printer model</th>
                                    <th className="py-3 px-3 text-[#212B36] font-bold">Purchase date</th>
                                    <th className="py-3 px-3 text-[#212B36] font-bold">Warranty Staus</th>
                                    <th className="py-3 px-3 text-[#212B36] font-bold">Address</th>
                                    <th className="py-3 px-3 text-[#212B36] font-bold">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rowsToShow.map((data) => (
                                    <tr
                                        className={`${data.id % 2 === 0 ? "bg-[#919192]/[6%]" : "bg-white"}`}
                                        key={data.id}
                                    >
                                        <td className="py-3 px-3">{data.id}</td>
                                        <td className="py-3 px-3">{data.cname}</td>
                                        <td className="py-3 px-3">{data.printermodal}</td>
                                        <td className="py-3 px-3">{data.purchasedate}</td>
                                        <td className="py-3 px-3">{data.warrantystatus}</td>
                                       <td className="py-3 px-3">{data.address}</td>
                                        <td className="py-2 px-3 flex items-center gap-4">

                                            <Link to="/Assignproductlist/Assignproductedit">
                                                <FaEdit size={20}
                                                    className="text-primary cursor-pointer"
                                                    onClick={() => handleEditClick(data)}
                                                />
                                            </Link>
                                            <FaTrash size={20}
                                                className="text-red-500 cursor-pointer"
                                                onClick={() => handleDeleteClick(data.id)}
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                        <div className="text-lg">
                            Showing {currentPage * rowsLimit + 1} to{" "}
                            {Math.min((currentPage + 1) * rowsLimit, AMCSTATUS.length)} of{" "}
                            {AMCSTATUS.length} entries
                        </div>
                        <div className="flex">
                            <button
                                className={`prev-btn px-3 py-1 ${currentPage === 0 && "pointer-events-none"}`}
                                onClick={previousPage}
                            >
                                Previous
                            </button>
                            {customPagination.map((_, index) => (
                                <button
                                    className={`px-3 py-1 ${currentPage === index ? "bg-primary text-white" : "bg-gray-200"
                                        }`}
                                    key={index}
                                    onClick={() => changePage(index)}
                                >
                                    {index + 1}
                                </button>
                            ))}
                            <button
                                className={`next-btn px-3 py-1 ${currentPage === totalPage - 1 && "pointer-events-none"
                                    }`}
                                onClick={nextPage}
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Assignproductlist
