 import React, { useState, useEffect } from 'react';
import { IoBusinessSharp } from "react-icons/io5";
import { ImCross } from "react-icons/im";
import { useLocation } from 'react-router-dom';

const SingleBranchCard = ({ index, data, onSave, onMapOpen,onDelete,clientName }) => {
  const path = useLocation();
  const clientId = path.pathname.split("/")[2];

  // Local state for form inputs initialized from props.data
  const [branchData, setBranchData] = useState({
    client_id: clientId,
    branch_name: data.branch_name || '',
    branch_address: data.branch_address || '',
    latitude: data.latitude || '',
    longitude: data.longitude || ''
  });
  const HandleSearchBtnClick = () => {
  if (branchData.branch_address?.trim()) {
    onMapOpen(branchData.branch_address); // send to parent
  }
};


  // Keep local state in sync if parent data changes (important when map updates)
  useEffect(() => {
    setBranchData({
      client_id:Number(clientId),
      branch_name: data.branch_name || '',
      branch_address: data.branch_address || '',
      latitude: data.latitude || '',
      longitude: data.longitude || ''
    });
  }, [data, clientId]);

  // Handle input changes locally
 const handleChange = (e) => {
  const { name, value } = e.target;
  const updated = {
    ...branchData,
    [name]: value
  };
  setBranchData(updated);
  onSave(updated, index); // update parent on every change
};


  // On save, send data to parent
  const handleSaveClick = () => {
    onSave(branchData, index);
  };

  // When user clicks search, notify parent to open map for this card
  const handleSearchClick = () => {
    onMapOpen(index);
  };

  return (
    <div className="bg-white max-w-sm rounded-lg overflow-hidden shadow-md p-5 space-y-4 border border-gray-200">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <IoBusinessSharp className="text-blue-600 text-xl" />
          <p className="text-base font-semibold text-gray-800 uppercase tracking-wide">
            {clientName}
          </p>
        </div>
        <div className="w-7 h-7 flex justify-center items-center rounded-full bg-gray-200 hover:bg-red-500 transition duration-200">
          <ImCross className="text-gray-600 hover:text-white text-xs cursor-pointer" onClick={onDelete} />
        </div>
      </div>

      {/* Branch Name Input */}
      <div className="space-y-1">
        <label className="block text-xs font-medium text-gray-700">Branch</label>
        <input
          type="text"
          name="branch_name"
          placeholder="Enter Branch Name"
          value={branchData.branch_name}
          onChange={handleChange}
          className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {/* Address Input with Search Button */}
      <div className="space-y-1">
        <label className="block text-xs font-medium text-gray-700">Address</label>
        <div className="flex space-x-2">
          <input
            type="text"
            name="branch_address"
            placeholder="Enter Address"
            value={branchData.branch_address}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            onClick={HandleSearchBtnClick}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3 py-1.5 rounded-md"
          >
            Search
          </button>
        </div>
      </div>

      {/* Coordinates Display */}
      <div className="bg-gray-100 p-2 rounded-md flex justify-between text-xs text-gray-700 border border-gray-200">
        <div className="flex items-center space-x-1">
          <span className="font-medium text-gray-600">Lat:</span>
          <span>{branchData.latitude || '-'}</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="font-medium text-gray-600">Long:</span>
          <span>{branchData.longitude || '-'}</span>
        </div>
      </div>

      {/* Save Button */}
      <div>
        <button
          onClick={handleSaveClick}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3 py-1.5 rounded-md"
        >
          Save
        </button>
      </div>

    </div>
  );
};

export default SingleBranchCard;
