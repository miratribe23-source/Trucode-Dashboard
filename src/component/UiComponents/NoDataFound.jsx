import noDataFoundImg from "../../assets/no data found.jpg"
const NoDataFound = () => {
    
  return (
    <div className='w-full max-w-md mx-auto bg-white border border-gray-300 rounded-lg mt-3 shadow-sm p-6 text-center'>
       <img
        src={noDataFoundImg} // Optional: Put your own image or leave this out
        alt="No Data"
        className="mx-auto mb-4 w-24 h-24 opacity-60"
      />
       <h3 className="text-lg font-semibold text-gray-700">No Data Found</h3>
      <p className="text-sm text-gray-500 mt-2">There is currently no data to display.</p>
    </div>
  )
}

export default NoDataFound;
