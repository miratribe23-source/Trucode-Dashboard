import React from 'react';
import { FaCross } from 'react-icons/fa';
import { IoIosCloseCircle } from 'react-icons/io';

const Imageview = ({ imageSrc, onClose }) => {
  return (
    <div 
      className='fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50'
    >
<IoIosCloseCircle   onClick={onClose} className='z-50 cursor-pointer top-2 right-3 absolute text-white w-12 h-12 flex justify-end items-end'/>

      <img
        src={imageSrc}
        alt="View"
        className="max-h-[75vh] max-w-[90vw] rounded-lg shadow-lg"
      />
    </div>
  );
};

export default Imageview;
