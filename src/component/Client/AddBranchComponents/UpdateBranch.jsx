 import React, { useEffect, useState } from 'react';
import { IoBusinessSharp } from "react-icons/io5";
import { ImCross } from "react-icons/im";
import BranchMap from './BranchMap';
import { useLocation, useNavigate } from 'react-router-dom';
import { createBranches, editSingleBranchAPI, getSingleBranchAPI } from '../../../api_services/branchServies';
import Swal from 'sweetalert2';

const UpdateBranch = () => {
  const navigate = useNavigate();
  const path = useLocation();
  const branchId = path.pathname.split("/")[3];

  const [branches, setBranches] = useState({
    branch_name: "",
    branch_address: "",
    latitude: "",
    longitude: ""
  });

  const [search, setSearch] = useState(false);
  const [dynamicData, setDynamicData] = useState({
    branch_address: '',
    latitude: '',
    longitude: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBranches((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleToServer = async () => {
    const { branch_name, branch_address, latitude, longitude } = branches;

    if (!branch_name.trim() || !branch_address.trim() || !latitude.toString().trim() || !longitude.toString().trim()) {
      Swal.fire({
        title: "Missing Information",
        text: "Please fill in branch name, address, latitude, and longitude.",
        icon: "error",
        confirmButtonColor: "#d33",
      });
      return;
    }

    try {
      const payload = {
        branches: branches,
      };

      // const response = await createBranches(payload);
       const editBranchResp=await editSingleBranchAPI(branchId,branches);
      if(editBranchResp.status===200){
              Swal.fire({
                  icon: "success",
                  title: "Updated Successfully!",
                  text: `${branches.branch_name}  have been updated.`,
                  timer: 1500,
                  showConfirmButton: true, // Adds a confirm button
                  showCloseButton: true,   // Adds a close (X) button
                  confirmButtonText: "OK"  // Custom text for the confirm button
                });
                navigate(-1);   
                }

      
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Failed to Add Branch',
        text: 'Something went wrong while saving the branch details.',
        confirmButtonColor: '#d33'
      });
    }
  };

  const HandleSearchBtnClick = () => {
    if (branches.branch_address?.trim()) {
      setDynamicData(branches);
      setSearch(true);
    }
  };

  const fetchClientsBranches = async () => {
    try {
      if (!branchId) return;
      const ClientBranchResp = await getSingleBranchAPI(branchId);
      setBranches({
        branch_name: ClientBranchResp.data.branch_name || "",
        branch_address: ClientBranchResp.data.branch_address || "",
        latitude: ClientBranchResp.data.latitude || "",
        longitude: ClientBranchResp.data.longitude || "",
      });
    } catch (error) {
      console.error("Error fetching client branches:", error);
    }
  };

  useEffect(() => {
    fetchClientsBranches();
  }, [branchId]);
  return (
    <>
      <div className="overflow-x-auto px-4 ">
        <div className="bg-white max-w-sm rounded-lg overflow-hidden shadow-md p-5 space-y-4  mb-2">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <IoBusinessSharp className="text-blue-600 text-xl" />
              <p className="text-base font-semibold text-gray-800 uppercase tracking-wide">
                {branches.branch_name}
              </p>
            </div>
            <div
              className="w-7 h-7 flex justify-center items-center rounded-full bg-gray-200 hover:bg-red-500 transition duration-200 cursor-pointer"
              onClick={() => navigate(-1)}
            >
              <ImCross className="text-gray-600 hover:text-white text-xs" />
            </div>
          </div>

          {/* Branch Name Input */}
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700">Branch</label>
            <input
              type="text"
              name="branch_name"
              placeholder="Enter Branch Name"
              value={branches.branch_name}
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
                value={branches.branch_address}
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
              <span>{branches.latitude || '-'}</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="font-medium text-gray-600">Long:</span>
              <span>{branches.longitude || '-'}</span>
            </div>
          </div>

          {/* Save Button */}
          <div>
            <button
              onClick={handleToServer}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3 py-1.5 rounded-md"
            >
              Save
            </button>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="mt-6 px-4  h-[350px] overflow-y-auto">
  {search && (
    <BranchMap
      key={dynamicData.branch_address}
      address={dynamicData.branch_address}
      latKey="latitude"
      lngKey="longitude"
      addressKey="branch_address"
      setData={(updated) => {
        setBranches((prev) => ({
          ...prev,
          ...updated
        }));
        setDynamicData((prev) => ({
          ...prev,
          ...updated
        }));
      }}
    />
  )}
</div>

    </>
  );
};

export default UpdateBranch;
