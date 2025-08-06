 import React, { useEffect, useState } from 'react';
import SingleBranchCard from './SingleBranchCard';
import BranchMap from './BranchMap';
import { useLocation, useNavigate } from 'react-router-dom';
import { createBranches } from '../../../api_services/branchServies';
import Swal from 'sweetalert2';
import { getCurrentClientAPI } from '../../../api_services/clientServices';


const AddBranch = () => {
    const navigate=useNavigate()
  const [branches, setBranches] = useState([]);
  const [search, setSearch] = useState(false);
  const [selectedBranchIndex, setSelectedBranchIndex] = useState(null);
  const[clientName,setClientName] = useState()
  const path = useLocation();
    const clientId = path.pathname.split("/")[2];
   

  // Dynamic data for currently active map card
  const [dynamicData, setDynamicData] = useState({
    branch_address: '',
    latitude: '',
    longitude: ''
  });

  // Add a new empty branch (with default empty fields)
  const handleAddNewBranch = () => {
    setBranches(prev => [...prev, {
        client_id:Number(clientId),
      branch_name: '',
      branch_address: '',
      latitude: '',
      longitude: ''
    }]);
  };

  // Save updated branch data from card input fields
  const handleSave = (data, index) => {
    console.log("handlesave his")
    setBranches(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], ...data };
      return updated;
    });
  };
const handleToServer=async()=>{
    try {
        const isAnyBranchInvalid = branches.some(branch =>
    !branch.branch_name?.trim() ||
    !branch.branch_address?.trim() ||
    !branch.latitude?.toString().trim() ||
    !branch.longitude?.toString().trim()
  );

  if (isAnyBranchInvalid) {
    Swal.fire({
      title: "Missing Information",
      text: "Please fill in branch name, address, latitude, and longitude for all branches.",
      icon: "error",
      confirmButtonColor: "#d33",
    });
    return;
  }
         const payload = {
      branches: branches,  // Wrap the array inside an object
    };
        const response=await createBranches(payload);
        if(response.status===201){
                Swal.fire({
                  title: `Success`,
                  text: "Branch Added Successfully",
                  icon: "success",
                  draggable: true,
              });
              navigate(-1)
            }
        
    } catch (error) {
        Swal.fire({
  icon: 'error',
  title: 'Failed to Add Branch',
  text: 'Something went wrong while saving the branch details.',
  confirmButtonColor: '#d33'
});


        
    }
}
  // When user clicks "Search" on a card, open map for that card
  const handleOpenMap = (index) => {
    console.log("map open?")
    setSelectedBranchIndex(index);
    setSearch(true);
    setDynamicData(branches[index] || {
      branch_address: '',
      latitude: '',
      longitude: ''
    });
  };
  const handleDeleteBranch = (index) => {
  setBranches(prev => prev.filter((_, i) => i !== index));
};
const fetchSingleClient=async()=>{
  try {
     const response=await getCurrentClientAPI(clientId);
        setClientName( response?.data?.client_name);
  } catch (error) {
    
  }
}

useEffect(()=>{
fetchSingleClient()
},[clientId])

console.log("All Branches ",branches)
  return (
    <>
      <div className="overflow-x-auto px-4">
        <div className='flex flex-row'>
             <button
          className="bg-blue-600 text-white font-medium py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200 shadow-sm hover:shadow-md mt-5 mb-5"
          onClick={handleAddNewBranch}
        >
          Add New Branch
        </button >
       {
        branches.length>0 &&(
             <button className='bg-blue-600 text-white font-medium py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200 shadow-sm hover:shadow-md mt-5 mb-5 ml-5' onClick={handleToServer}>save all branches </button>
        )
       }
        </div>
       

        {/* Branch Cards Horizontal Scroll */}
        <div className="grid grid-flow-col auto-cols-[minmax(370px,_1fr)] gap-4 overflow-x-auto pb-4">
          {branches.map((branch, index) => (
            <SingleBranchCard
  key={index}
  index={index}
  clientName={clientName}
  data={branch}
  onSave={handleSave}
  setSearch={setSearch}
  onDelete={() => handleDeleteBranch(index)}
  onMapOpen={(address) => {
    setSelectedBranchIndex(index);
    setSearch(true);
    
    setDynamicData({
      branch_address: address,
      latitude: '',
      longitude: ''
    });
  }}
/>

          ))}
        </div>
      </div>

      {/* Map Section */}
          <div className="mt-6 px-4  h-[350px] overflow-y-auto"> 
        {search && selectedBranchIndex !== null && (
          <BranchMap
            key={dynamicData.branch_address}
            address={dynamicData.branch_address}
            latKey="latitude"
            lngKey="longitude"
            addressKey="branch_address"
            setData={(updated) => {
              // Update dynamic map state for UI
              setDynamicData(prev => ({ ...prev, ...updated }));

              // Also update the specific branch in branches array
              setBranches(prev => {
                const updatedBranches = [...prev];
                updatedBranches[selectedBranchIndex] = {
                  ...updatedBranches[selectedBranchIndex],
                  ...updated
                };
                return updatedBranches;
              });
            }}
          />
        )}
      </div>
    </>
  );
};

export default AddBranch;
