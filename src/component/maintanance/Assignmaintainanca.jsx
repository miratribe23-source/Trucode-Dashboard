import React, { useEffect, useRef, useState } from 'react'

import { Link } from 'react-router-dom'
import "flowbite"
export const priority = [
  { name: "High" },
  { name: "Medium" },
  { name: "Low" },
 
];

export const productmodel = [
  { name: "H9Trucode® LC2000 " },
  { name: "H9Trucode® LC2000 " },

];

const Assignmaintainanca = () => {
     const [isOpenClient, setIsOpenClient] = React.useState(false);
      const [searchQuery, setSearchQuery] = useState('');
      
          const [isOpenproduct, setIsOpenproduct] = React.useState(false);
          const [searchQueryproduct, setSearchQueryproduct] = useState('');
          const datepickerRef = useRef(null);

          useEffect(() => {
            if (datepickerRef.current) {
              import("flowbite").then((module) => {
                const Datepicker = module.Datepicker;
                new Datepicker(datepickerRef.current, {
                  autohide: true,
                });
              });
            }
          }, []);
      const toggleDropdown = () => setIsOpenClient(!isOpenClient);

    const toggleDropdownproduct = () => setIsOpenproduct(!isOpenproduct);

      const handleSearchChange = (e) => setSearchQuery(e.target.value);
  
      const filteredpriority = priority.filter(client =>
          client.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      const filteredproductmodel = productmodel.filter(client =>
          client.name.toLowerCase().includes(searchQueryproduct.toLowerCase())
      );
   
  return (
    <div>
        <div className=''>
          <div className='flex flex-row-reverse justify-between items-center pt-0 pb-2'>
            <div className='btn-blue cursor-pointer'>
              <Link to="/client" className='text-lg text-white  '>Back</Link>
            </div>
  
  <div className='flex gap-4'>


          <div>
                        <button
                            id="dropdownDefaultButton"
                            onClick={toggleDropdown}
                            data-dropdown-toggle="dropdown"
                            className="bg-gray-50 border border-gray-300 text-gray-900 mb-2 dark:focus:ring-primary dark:focus:border-primary 
                            font-medium rounded-lg text-sm px-2 py-2.5  text-center inline-flex items-center "
                            type="button"
                        >
                            Select Priority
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
                                    {filteredpriority.length > 0 ? (
                                        filteredpriority.slice(0, 5).map((client, index) => (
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



               


<div className="relative max-w-sm">
      <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
        <svg
          className="w-4 h-4 text-gray-500 dark:text-gray-400"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M20 4a2 2 0 0 0-2-2h-2V1a1 1 0 0 0-2 0v1h-3V1a1 1 0 0 0-2 0v1H6V1a1 1 0 0 0-2 0v1H2a2 2 0 0 0-2 2v2h20V4ZM0 18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8H0v10Zm5-8h10a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z" />
        </svg>
      </div>
      <input
        ref={datepickerRef}
        id="datepicker-autohide"
        type="text"
        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary focus:border-primary block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary dark:focus:border-primary"
        placeholder="Select service date"
      />
    </div>

           </div>
</div>





  
          <form className="max-w-xl pt-5 pb-6 px-6 mb-4 rounded-lg bg-white ">
          <div className="flex gap-6 pb-">
          <div className="mb-5 ">
                    <label for="select_product_model" className="block mb-2 text-md font-medium
                     text-gray-900 dark:text-white">Select Technician</label>

                    <input

                        id="select_product_model"
                        type="text"
                        placeholder="Search"
                        value={searchQueryproduct}
                        onChange={(e) => setSearchQueryproduct(e.target.value)}
                        onClick={toggleDropdownproduct} // Open dropdown when clicking input
                        className="shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-md 
                rounded-lg focus:ring-primary focus:border-primary block w-96 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary dark:focus:border-primary dark:shadow-xs-light"
                    />

                    {isOpenproduct && (
                        <div id="dropdown" className="z-10 absolute bg-white divide-y divide-gray-100 rounded-lg
                         shadow-xl w-96">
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
          
          </div>
  
  </form>
  </div>
  </div>
  )
}

export default Assignmaintainanca;
