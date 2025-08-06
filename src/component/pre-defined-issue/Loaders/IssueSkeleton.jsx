import React from "react";

const IssueSkeleton = () => {
  return (
  //  <div className="overflow-x-auto">
  //     <table className="w-full min-w-max table-auto text-left mx-2">
        
        <tbody>
          {Array(5)
            .fill(null)
            .map((_, index) => (
              <tr key={index} className="text-xs font-normal border-b border-blue-gray-50">
                {Array(4)
                  .fill(null)
                  .map((_, idx) => (
                    <td key={idx} className="pl-4 py-2">
                      <div className="h-4 w-24 bg-gray-200 animate-pulse rounded"></div>
                    </td>
                  ))}
                <td className="pl-4 py-2">
                  <div className="flex gap-3">
                    <div className="w-2 h-6 bg-gray-200 animate-pulse rounded"></div>
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
    //   </table>
    // </div>
  );
};

export default IssueSkeleton;
