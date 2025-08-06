import React from 'react';
import { BsExclamationCircle } from 'react-icons/bs';
import { FaCheckCircle } from 'react-icons/fa';

const Yellowticket = ({ ticket }) => {
  return (
    <>
      <div className="flex border border-gray-300 rounded-lg shadow-md mb-5 bg-white">
        <div className="w-8 bg-primary rounded-r-lg flex items-center justify-center text-white text-xs rotate-180">
        <span className="rotate-90">Chargeable</span>
        </div>

        <div className="flex-1 grid grid-cols-[450px_400px_210px]">
          <div className="border-r-2 flex justify-center border-gray-300 w-[450px]">
            <div className="px-6 py-5">
              <div className="flex justify-between">
                <h3 className="text-xl font-bold text-gray-800">#{ticket.id}</h3>
                <span className="mr-6 text-green-500 text-lg">
                  <FaCheckCircle size={30}/>
                </span>
              </div>
              <h4 className="mt-2 text-lg font-bold text-gray-900 flex items-center">
                {ticket.title}
              </h4>
              <div className="flex mt-2 justify-between">
                <p className="text-md text-gray-500 mt-1">{ticket.description}</p>
              </div>
            </div>
          </div>

          <div className="w-[400px] text-sm border-gray-300 text-gray-700">
            <div className="px-4 py-5">
              <div className="flex mb-2 justify-between items-center">
                <h2 className="text-3xl font-bold text-black">Mourya Steels</h2>
                <button
                  className={`text-sm font-bold px-2 py-1 flex rounded ${
                    ticket.priority === 'High'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {ticket.priority}
                </button>
              </div>
              <p className="text-md mb-2 font-bold text-gray-900">{ticket.companyName}</p>
              <p className="mb-2 font-bold">
                Department: <span className='font-medium'>{ticket.department}</span>
              </p>
              <p className="mb-2 font-bold">
                POC: <span className='font-medium'>{ticket.poc}</span>
              </p>
              <p className="mb-2 font-bold">
                Technician Service Date: {ticket.serviceDate || '-'}
              </p>
              <p className='font-bold'>
                Technician Assigned Status:{' '}
                <span
                  className={`font-light px-2 py-1 rounded-md ${
                    ticket.assignedStatus === 'Not Assigned'
                      ? 'text-red-600 bg-red-200'
                      : 'text-green-600 bg-green-300'
                  }`}
                >
                  {ticket.assignedStatus}
                </span>
              </p>
            </div>
          </div>

          <div className="w-[206px] bg-yellow-400 rounded-r-lg text-white">
            <div className="px-4 py-3  border-b-2">
              <div className=''>
                <h3 className="text-sm">created at : 04-01-2025 | 12:45 PM</h3>
              </div>
              </div>
              <div className='px-4 py-3'>
              <div className="mt-2 text-md">
                Ticket Status: {ticket.status}
              </div>
              <p className="text-md mt-1">
                AMC Status:{' '}
                <span
                  className={`font-semibold ${
                    ticket.amcStatus === 'Active'
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {ticket.amcStatus}
                </span>
              </p>
              <a
                href="#"
                className="text-text-white hover:underline text-md mt-2 inline-block"
              >
                View Details
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Yellowticket;
