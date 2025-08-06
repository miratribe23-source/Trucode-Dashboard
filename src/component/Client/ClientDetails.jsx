import React, { useState } from "react";
import email from "../../assets/email.png";
import hub from "../../assets/hub.png";
import officebuilding from "../../assets/office-building.png";
import telephone from "../../assets/telephone.png";

import { GoGitBranch } from "react-icons/go";
import EditBranch from "./EditBranches";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import ClientEdit from "./Clientedit";
import { useLocation, useNavigate } from "react-router-dom";

const ClientDetails = ({ clientInfo, printerForm, setRefresh }) => {
    const navigate=useNavigate()
    const [currentBranchId, setCurrentBranchId] = useState();
    const [openEditBranch, setOpenEditBranch] = useState(false); //for edit the branch
    const [openEditclient, setOpenEditclient] = useState(false); // To open Edit Modal
    const [currentclientId, setCurrentclientId] = useState(null); // For editing
 const location=useLocation();
 const clientId = location.pathname.split('/')[2];
 console.log("the printer form value is shere ", printerForm, clientInfo);
 console.log("bro bro i got client id ",clientId)
    return (
        <div className={`w-full transition duration-300 ${printerForm ? "pointer-events-none blur-sm" : ""}`}>
            <div className="z-50 w-full">
                {clientInfo && (
                    <div className="flex flex-col rounded-md bg-white shadow-2xl">
                        <div className="flex flex-row bg-primary justify-center items-center">
                        <h2 className="px-5 py-2 text-lg  font-bold text-white ">CLIENT DETAILS</h2>
                        <button
  onClick={() => {
    setCurrentclientId(clientId);
    // setOpenEditclient(true);
    // navigate(`client/edit/${clientId}`)
    navigate(`/client/edit/${clientId}`)
  }}
  className="flex items-center m-1 border-2 border-white-500 rounded-md bg-primary p-1 text-sm  text-white transition-all hover:shadow-xl sm:w-auto"
>
  <span className="font-bold">
    <PencilSquareIcon className="h-4 w-4 text-white" />
  </span>
  Edit Client
</button>

                        </div>
                        <hr />
                        <div className="flex flex-col gap-2  px-8 py-4  ">
                            <div className="flex flex-row items-center gap-2 ml-3  ">
                                <img
                                    src={officebuilding}
                                    className="w-5 mb-1"
                                />
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm font-bold">{clientInfo.client_name}</h2>
                                    {/* <h2 className="px-4 text-sm font-normal">Pan Number : {clientInfo.pan_no}</h2> */}
                                </div>
                            </div>
                            <div className="flex flex-row  gap-2 ml-3 items-center">
                                <img
                                    src={hub}
                                    className="w-5 mb-1"
                                />
                                <div className="flex flex-col">
                                    <h2 className="px-4 text-sm font-bold">{clientInfo.branches && clientInfo.branches.length} branches</h2>
                                </div>
                            </div>
                        </div>
                        
                        <div className="flex flex-col gap-2 border-b-[1px] pb-4 ">
                            <div className="left-0 top-0 w-fit rounded-br-2xl bg-primary ml-12">
                                <p className="p-1 text-sm font-bold text-white px-8">CONTACT DETAILS</p>
                            </div>
                            <div className="relative flex flex-row items-center gap-2 px-12">
                                <img
                                    src={email}
                                    className="pt-1 w-5"
                                />
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm font-bold">{clientInfo.poc_email}</h2>
                                </div>
                            </div>
                            <div className="flex flex-row  items-center gap-2 px-11">
                                <img
                                    src={telephone}
                                   
                                    className="pt-1 w-5 "
                                />
                                <div className="flex flex-col">
                                    <h2 className="px-4 text-sm  font-bold">{clientInfo.poc_mobile_number}</h2>
                                </div>
                            </div>
                           
                        </div>
                    
                        <div className="flex flex-col gap-2 border-b-[1px] ">
                            <div className="left-0 top-0 w-fit rounded-br-2xl bg-primary ml-12">
                                <p className="p-1 text-sm font-bold text-white px-8">REGISTRATION DETAILS</p>
                            </div>
                            <div className="relative flex flex-row items-start gap-2 px-8">
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm font-bold text-gray-500">PAN NUMBER</h2>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm font-bold">{clientInfo.pan_no}</h2>
                                </div>
                            </div>
                            <hr />
                            <div className="relative flex flex-row items-start gap-2 px-8">
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm font-bold text-gray-500">GST NUMBER</h2>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm  font-bold">{clientInfo.gst_no}</h2>
                                </div>
                            </div>
                            <div className="relative flex flex-row items-start gap-2 px-8 border-t-[1px] py-2 ">
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm font-bold text-gray-500">CLIENT BILLING ADDRESS</h2>
                                    <h2 className="px-4 text-sm font-bold">{clientInfo.client_billing_address}</h2>

                                </div>
                           
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 border-b-[1px] pb-2 ">
                            <div className="left-0 top-0 w-fit rounded-br-2xl bg-primary ml-12">
                                <p className="p-1 text-sm  font-bold text-white px-8">REGISTERED ADDRESS</p>
                            </div>
                            <div className="relative flex flex-row items-start gap-2 px-8">
                                
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm  font-bold">{clientInfo.client_billing_address}</h2>
                                </div>
                            </div>
                         
                        </div>


{/* ************************************** this is for client purchase manager  ****************** */}
                        <div className="flex flex-col gap-2 border-b-[1px] ">
                            <div className="left-0 top-0 w-fit rounded-br-2xl bg-primary ml-12">
                                <p className="p-1 text-sm font-bold text-white px-8">PURCHASE MANAGER</p>
                            </div>
                            <div className="relative flex flex-row items-start gap-2 px-8">
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm font-bold text-gray-500">NAME</h2>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-2 text-sm font-bold">{clientInfo.purchase_manager_name}</h2>
                                </div>
                            </div>
                            <div className="relative flex flex-row items-start gap-2 px-8">
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm font-bold text-gray-500">EMAIL</h2>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-2 text-sm font-bold">{clientInfo.purchase_manager_email}</h2>
                                </div>
                            </div>
                            <div className="relative flex flex-row items-start gap-2 px-8 pb-2">
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm font-bold text-gray-500">MOBILE</h2>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-0 text-sm font-bold">+91 {clientInfo.purchase_manager_mobile}</h2>
                                </div>
                            </div>
                         
                        </div>
                    {/* ************************************** this is for client purchase manger  ****************** */}

                    {/* ************************************** this is for client admin ****************** */}

                    <div className="flex flex-col gap-2 border-b-[1px] ">
                            <div className="left-0 top-0 w-fit rounded-br-2xl bg-primary ml-12">
                                <p className="p-1 text-sm font-bold text-white px-8">CLIENT ADMIN</p>
                            </div>
                            <div className="relative flex flex-row items-start gap-2 px-8">
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm font-bold  text-gray-500">NAME</h2>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm font-bold">{clientInfo.client_admin}</h2>
                                </div>
                            </div>
                            <div className="relative flex flex-row items-start gap-2 px-8">
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm  font-bold text-gray-500">EMAIL</h2>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-2 text-sm font-bold">{clientInfo.admin_email}</h2>
                                </div>
                            </div>
                            <div className="relative flex flex-row items-start gap-2 px-8 pb-2">
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-sm font-bold text-gray-500">MOBILE</h2>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-0 text-sm font-bold"> +91 {clientInfo.admin_mobile_number}</h2>
                                </div>
                            </div>
                         
                        </div>


                    {/* ************************************** this is for client admin ****************** */}


                        <div className="flex flex-col gap-2 border-b-[1px] pb-2 ">
                        <div className="left-0 top-0 w-fit rounded-br-2xl bg-primary ml-12">
                                <p className="p-1 text-sm font-semibold text-white px-8">BRANCH</p>
                            </div>
                                <div className="flex flex-col gap-2 px-8">
                                    {clientInfo.branches.map((branch, index) => (
                                        <div className="flex items-center justify-between gap-2">
                                            <h2
                                                key={branch.id}
                                                variant="medium"
                                               className="px-4  font-bold text-sm"
                                            >
                                                {index + 1}. {branch.branch_name}
                                            </h2>
                                            <button
                                                onClick={() => {
                                                    setCurrentBranchId(branch.id);
                                                    // setOpenEditBranch(true);
                                                    navigate(`/update/branch/${branch.id}`)
                                                }}
                                            >
                                                <PencilSquareIcon className="h-4 w-4 text-gray-500" />
                                            </button>
                                        </div>
                                    ))}
                            </div>
                         
                        </div>
                    </div>
                )}
                
            </div>
            <ClientEdit
                isOpen={openEditclient}
                setIsOpen={setOpenEditclient}
                currentclientId={currentclientId}
                setCurrentclientId={setCurrentclientId}
                setRefresh={setRefresh}

                
            />
            {openEditBranch && (
                <EditBranch
                    isOpen={openEditBranch}
                    setIsOpen={setOpenEditBranch}
                    currentBranchId={currentBranchId}
                    setRefresh={setRefresh}
                />
            )}
        </div>
    );
};

export default ClientDetails;
