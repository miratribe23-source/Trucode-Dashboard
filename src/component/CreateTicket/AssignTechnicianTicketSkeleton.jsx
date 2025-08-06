import React from 'react'

const AssignTechnicianTicketSkeleton = () => {
  return (
    <tbody>
      {Array(4)
        .fill(null)
        .map((_, index) => (
          <tr key={index} className="text-xs font-normal border-b border-blue-gray-50">
            {/* Name */}
            <td className="pl-4 py-2">
              {/* <div className="h-4 w-32 bg-gray-200 animate-pulse rounded"></div> */}
               <div className="h-4 w-32 bg-gray-200 animate-pulse rounded mx-auto"></div>   
            </td>
            {/* Mobile */}
            <td className="pl-4 py-2">
              {/* <div className="h-4 w-24 bg-gray-200 animate-pulse rounded"></div>
               */}
                <div className="h-4 w-32 bg-gray-200 animate-pulse rounded mx-auto"></div>
            </td>
            {/* Dummy 0 */}
            <td className="pl-4 py-2">
              {/* <div className="h-4 w-8 bg-gray-200 animate-pulse rounded"></div> */}
               <div className="h-4 w-32 bg-gray-200 animate-pulse rounded mx-auto"></div>
            </td>
            {/* Action Button Placeholder */}
            <td className="pl-4 py-2">
              {/* <div className="w-16 h-6 bg-gray-200 animate-pulse rounded"></div> */}
               <div className="h-4 w-32 bg-gray-200 animate-pulse rounded mx-auto"></div>
            </td>
          </tr>
        ))}
    </tbody>
  )
}

export default AssignTechnicianTicketSkeleton;
