// import { useState } from "react";

// export default function MainIssue({issueDescription, setIssueDescription}) {
//   const [image, setImage] = useState(null);

//   const handleImageChange = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//     const updatedStep = { ...issueDescription, "issue_image": file };
//     setIssueDescription(updatedStep);

//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setImage(reader.result);
//       };
//       console.log("File", file);
//       console.log("Reader", reader);
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleDrop = (event) => {
//     event.preventDefault();
//     const file = event.dataTransfer.files[0];
//     if (file) {
//         const updatedStep = { ...issueDescription, "issue_image": file };
//     setIssueDescription(updatedStep);s
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setImage(reader.result);
//       };
//       console.log("File", file);
//       console.log("Reader", reader);
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     const updatedStep = { ...issueDescription, [name]: value };
//     setIssueDescription(updatedStep);
//   };

//   return (
//     <form className=" w-full  p-4">
//       {/* Heading */}
//       <h2 className="mb-4 text-xl font-semibold text-slate-900">Issue Details</h2>

//       <div className="mb-5 flex justify-between gap-6">
//         {/* Left Column */}
//         <div className="w-full">
//           <div className="pb-2">
//             <label className="text-md mb-2 block text-slate-900">Issue Name</label>
//             <input
//               type="text"
//               name="issue_title"
//               value={issueDescription.issue_title}
//               className="w-full rounded-md border border-slate-400 bg-transparent px-3 py-2 text-sm text-slate-700 shadow-sm transition duration-300 ease-in-out placeholder:text-slate-400 hover:border-slate-300 focus:border-slate-400 focus:shadow focus:outline-none"
//               placeholder="Enter Issue Name"
//               onChange={handleChange}
//             />
//           </div>
//           <div className="pb-2">
//             <label className="text-md mb-2 block text-slate-900">Issue Description</label>
//             <textarea
//               rows="7"
//               name="issue_description"
//               value={issueDescription.issue_description}
//               className="w-full rounded-md border border-slate-400 bg-transparent px-3 py-2 text-sm text-slate-700 shadow-sm transition duration-300 ease-in-out placeholder:text-slate-400 hover:border-slate-300 focus:border-slate-400 focus:shadow focus:outline-none"
//               placeholder="Enter Issue Description"
//               onChange={handleChange}
//             />
//           </div>
//         </div>

//         {/* Right Column - Image Upload */}
//         <div className="w-full">
//           <label className="text-md mb-2 block text-slate-900">Issue Image</label>
//           <div
//             className="relative flex h-40 w-full cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-slate-400 bg-gray-50 p-4 text-center hover:border-slate-300"
//             onDrop={handleDrop}
//             onDragOver={(e) => e.preventDefault()}
//           >
//             {image ? (
//               <img src={image} alt="Preview" className="h-full w-full object-cover rounded-md" />
//             ) : (
//               <p className="text-sm text-gray-600">Drag & Drop or Click to Upload</p>
//             )}
//             <input
//               type="file"
//               accept="image/*"
//               className="absolute h-full w-full opacity-0 cursor-pointer"
//               onChange={handleImageChange}
//             />
//           </div>
//         </div>
//       </div>
//     </form>
//   );
// }

import { SelectContext } from "@material-tailwind/react/components/Select/SelectContext";
import { useEffect, useState,useRef } from "react";

export default function MainIssue({ issueDescription, setIssueDescription }) {
  const [image, setImage] = useState(null);
  const [selectedFiles ,setSelectedFiles]=useState([])
  const [selectedImages,setSelectedImages]=useState([])
  const scrollRef = useRef(null);


  const handleImageChange = (event) => {
    
    const files = Array.from(event.target.files); // Get all files
    setSelectedFiles(files)
    const imageUrls = files.map(file => URL.createObjectURL(file)); // Convert File to URL
    setSelectedImages(prev => [...prev, ...imageUrls]); // Store the URLs
    console.log("final images",files);
  console.log("selected files -->", selectedFiles);
  console.log("typeof file",typeof(files))
  
    if (files) {
      const updatedStep = { ...issueDescription, issue_image: files };
      setIssueDescription(updatedStep);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      // reader.readAsDataURL(files);
    }
  };

    
const removeImgFromSelected=(index)=>{
  console.log("removing image numer",index)
  // const imgs = selectedFiles.filter((_, i) => i !== index);
  const imgs=selectedFiles.splice(index, 1);
  setIssueDescription((prev) => ({
    ...prev,
    issue_image: selectedFiles,
  }));

  

  // setSelectedImages(updatedSelectedImages);
  console.log("successfully removed bro imagesewwww",issueDescription)
  
  
}


  const handleDrop = (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) {
      const updatedStep = { ...issueDescription, issue_image: file };
      setIssueDescription(updatedStep);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedStep = { ...issueDescription, [name]: value };
    setIssueDescription(updatedStep);
  };

  useEffect(() => {
    const scrollContainer = scrollRef.current;
  
    const handleWheel = (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        scrollContainer.scrollLeft += e.deltaY;
      }
    };
  
    scrollContainer.addEventListener('wheel', handleWheel, { passive: false });
  
    return () => {
      scrollContainer.removeEventListener('wheel', handleWheel);
    };
  }, []);
  
  return (
    <form className="w-full p-4 ">
      {/* Heading */}
      <h2 className="mb-4 text-xl font-semibold text-slate-900">Issue Details</h2>

      <div className="flex gap-6 mb-4">
        {/* Left Column - Issue Title & Issue Image (Matching height with description) */}
        <div className="w-1/2 flex flex-col">
          {/* Issue Title */}
          <div className="pb-2">
            <label className="text-md mb-2 block text-slate-900">Issue Name</label>
            <input
              type="text"
              name="issue_title"
              value={issueDescription.issue_title}
              className="w-full rounded-md border border-slate-400 bg-transparent px-3 py-2 text-sm text-slate-700 shadow-sm transition duration-300 ease-in-out placeholder:text-slate-400 hover:border-slate-300 focus:border-slate-400 focus:shadow focus:outline-none"
              placeholder="Enter Issue Name"
              onChange={handleChange}
            />
          </div>

         

          {/* image section for testing */}
          <div className="flex-grow mb-4">
  <label className="text-md mb-2 block text-slate-900">Issue Image</label>
  <div
    className="relative flex h-full min-h-[250px] w-full cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-slate-400 bg-gray-50 p-4 text-center hover:border-slate-300"
    onDrop={handleDrop}
    onDragOver={(e) => e.preventDefault()}
  >



    <input
      type="file"
      accept="image/*"
      multiple
      className="absolute h-full w-full opacity-0 cursor-pointer"
      onChange={handleImageChange}
    />
  </div>
</div>

        </div>

        {/* Right Column - Issue Description (Same height as image) */}
        <div className="w-1/2 flex flex-col mb-4">
          <label className="text-md mb-2 block text-slate-900">Issue Description</label>
          <textarea
            name="issue_description"
            value={issueDescription.issue_description}
            className="h-full min-h-full w-full flex-grow rounded-md border border-slate-400 bg-transparent px-3 py-2 text-sm text-slate-700 shadow-sm transition duration-300 ease-in-out placeholder:text-slate-400 hover:border-slate-300 focus:border-slate-400 focus:shadow focus:outline-none"
            placeholder="Enter Issue Description"
            onChange={handleChange}
          />
        </div>
      </div>
      <div
  ref={scrollRef}
  // onClick={(e)=>  e.stopPropagation()} // 💥 Stops the event from reaching parent}
  onClick={(e) => {
    e.stopPropagation(); // ✅ this prevents click from bubbling to parent
  }}
  className="flex gap-4 overflow-x-auto max-h-[250px] px-2 py-1"
  style={{ whiteSpace: 'nowrap' }} // make sure items overflow horizontally
>
  
<div
  ref={scrollRef}

  className="flex gap-4 overflow-x-auto overflow-y-hidden max-h-[250px] w-full px-2 py-1 relative mt-4 border-1 bg-gray-50 shadow-sm rounded-xl"
  style={{ whiteSpace: 'nowrap' }}
>
  {selectedImages.map((imgSrc, index) => (
    <div key={index} className="relative  min-h-[150px] min-w-[150px] object-cover rounded-md border flex-none p-2">
      
      <img
        src={imgSrc}
        alt={`Preview ${index + 1}`}
        className="h-[150px] w-[150px] object-cover rounded-md border flex-none"
      />

      {/* ❌ Close Button on top-right of the image */}
       <button
        type="button" 
        onClick={(e) => {
          e.stopPropagation();      
          const updated = selectedImages.filter((_, i) => i !== index);
          setSelectedImages(updated);
          removeImgFromSelected(index)
        }}
        className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-700"
      >
        ✕
      </button>
    </div>
  ))} 
</div>


</div>
    </form>
  );
}
