import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Link, useNavigate } from "react-router-dom";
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
export const productmodel = [
    { name: "H9Trucode® LC2000 " },
    { name: "H9Trucode® LC2000 " },

];

const Assignnewproductedit = () => {

    const [isOpenClient, setIsOpenClient] = React.useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const [isOpenClientadd, setIsOpenClientadd] = React.useState(false);
    const [searchQueryclientadd, setSearchQueryclientadd] = useState('');


    const [isOpenproduct, setIsOpenproduct] = React.useState(false);
    const [searchQueryproduct, setSearchQueryproduct] = useState('');


    const toggleDropdown = () => setIsOpenClient(!isOpenClient);
    const toggleDropdownclientadd = () => setIsOpenClientadd(!isOpenClientadd);
    const toggleDropdownproduct = () => setIsOpenproduct(!isOpenproduct);

    const handleSearchChange = (e) => setSearchQuery(e.target.value);
    const handleSearchChangeclientadd = (e) => setSearchQueryclientadd(e.target.value);
    const handleEditClick = (technician) => {
        setEditingTechnician(technician);
    };

    const handleDeleteClick = (id) => {
        if (window.confirm("Are you sure you want to delete this technician?")) {
            const updatedList = productList.filter((tech) => tech.id !== id);
            setProductList(updatedList);
            updateRowsToShow(updatedList, currentPage);
        }
    };
    // Filter clients based on search query
    const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const filteredproductmodel = productmodel.filter(client =>
        client.name.toLowerCase().includes(searchQueryproduct.toLowerCase())
    );

    const filteredClientadd = clientsaddress.filter(client =>
        client.name.toLowerCase().includes(searchQueryclientadd.toLowerCase())
    );




    return (
        <>
            <div className="pt-0 pb-4">



                <div className='flex  gap-14'>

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
            </div>





            <div className=''>

                <h5 className='pb-4 text-xl'>
                    Edit Product assign
                </h5>
            </div>

            <form className="max-w-full pt-5 pb-5 px-6 rounded-lg bg-white ">

                <div className="mb-5 w-full">
                    <label for="select_product_model" className="block mb-2 text-md font-medium text-gray-900 dark:text-white">Select product model</label>

                    <input

                        id="select_product_model"
                        type="text"
                        placeholder="Search"
                        value={searchQueryproduct}
                        onChange={(e) => setSearchQueryproduct(e.target.value)}
                        onClick={toggleDropdownproduct} // Open dropdown when clicking input
                        className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-md 
                rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary dark:focus:border-primary dark:shadow-xs-light"
                    />

                    {isOpenproduct && (
                        <div id="dropdown" className="z-10 absolute bg-white divide-y divide-gray-100 rounded-lg shadow-xl w-[500px]">
                            {/* Input Field with onClick event */}

                            <ul className="py-3 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
                                {filteredproductmodel.length > 0 ? (
                                    filteredproductmodel.slice(0, 5).map((client, index) => (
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


                <div className="mb-5 w-full">
                    <label for="product_invoice_no" className="block mb-2 text-md font-medium text-gray-900 dark:text-white">Product Invoice No</label>
                    <input type="text" id="product_invoice_no" className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-md rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary dark:focus:border-primary dark:shadow-xs-light" placeholder="John Doe" required />
                </div>






                <div className="mb-5 w-full">
                    <label for="purchase_date" className="block mb-2 text-md font-medium text-gray-900 dark:text-white">Purchase Date</label>
                    <input type="number" id="purchase_date" className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-md rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary dark:focus:border-primary dark:shadow-xs-light" placeholder="123456" required />
                </div>









                <div className="mb-5 w-full">
                    <label for="unique_product_code" className="block mb-2 text-md font-medium text-gray-900 dark:text-white">Unique product code </label>
                    <input type="text" id="unique_product_code" className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-md rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary dark:focus:border-primary dark:shadow-xs-light" placeholder="123-456-7890" required />
                </div>





                <Link to="/Assignproductlist">

                    <button type="submit" className="text-white bg-primary hover:bg-primary 
                    focus:ring-4 focus:outline-none focus:ring-primary font-medium rounded-lg 
                    text-md px-5 py-2.5 text-center dark:bg-primary dark:hover:bg-[#0808085e] dark:focus:ring-blue-800">Assign</button>
                </Link>
            </form>





        </>
    )
}

export default Assignnewproductedit
