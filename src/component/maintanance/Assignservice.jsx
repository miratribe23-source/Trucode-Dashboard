
import { Button, Option, Select } from '@material-tailwind/react';
import React from 'react'
import { Link } from 'react-router-dom';

export const Product = [
      { name: "H9Trucode® LC2000 " },
      { name: "H9Trucode® LC2000 " },
      { name: "H9Trucode® LC2000 " },
      { name: "H9Trucode® LC2000 " },
  ];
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
    { name: "sector-1" },
    { name: "sector-2" },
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
  
  export const Department = [
    { name: "Production" },
    { name: "Mnufacturing" },
  ];
  


const Assignservice = () => {




  return (
<>

<div className="flex justify-between pb-4">

<div className="flex flex-nowrap gap-x-32">
  <div className="w-20">
    <Select color="blue" label="Select Client" isSearchable>
      {clients.map((client, index) => (
        <Option key={index}>{client.name}</Option>
      ))}
    </Select>
  </div>

  <div className="w-20">
    <Select color="blue" label="Select Address">
      {clientsaddress.map((address, index) => (
        <Option key={index}>{address.name}</Option>
      ))}
    </Select>
  </div>

  <div className="w-20">
    <Select color="blue" label="Select Service">
      {service.map((srv, index) => (
        <Option key={index}>{srv.name}</Option>
      ))}
    </Select>
  </div>

  <div className="w-20">
    <Select color="blue" label="Select Department">
      {Department.map((dep, index) => (
        <Option key={index}>{dep.name}</Option>
      ))}
    </Select>
  </div>
  <div className="w-20">
    <Select color="blue" label="Select Product">
      {Product.map((product, index) => (
        <Option key={index}>{product.name}</Option>
      ))}
    </Select>
  </div>
</div>
<div className="flex  ">
</div>




<Link to="/Maintainance">

<Button className="flex items-center gap-3 bg-primary" size="sm">
         Back
            </Button>
</Link>

</div>




         <div className="max-w-lg  space-y-2 p-4 bg-white shadow-lg rounded-lg">


           <form className="max-w-xl pt-1 pb-5 px-6 rounded-lg bg-white ">
    
    
 
       

         <div className="mb-5">
        <label className="block mb-2 text-md text-slate-600">Full name</label>
        <input
          type="text"
          className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease-in-out focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
          placeholder="Enter your full name"
        />
      </div>

<Link to="/maintainance">

<Button className="flex items-center gap-3 bg-primary" size="sm">
           Assign Technician
            </Button>
</Link>

       </form>
       </div>

</>  )
}

export default Assignservice