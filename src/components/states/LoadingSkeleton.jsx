import React from 'react';

const LoadingSkeleton = ({ count = 4, type = 'card' }) => {
  const skeletons = Array(count).fill(0);

  if (type === 'stat') {
    // Dashboard StatCard skeleton
    return (
      <>
        {skeletons.map((_, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 animate-pulse flex items-center justify-between">
            <div>
              <div className="h-4 bg-gray-200 rounded w-24 mb-2" />
              <div className="h-8 bg-gray-200 rounded w-20" />
            </div>
            <div className="w-12 h-12 bg-gray-200 rounded-full" />
          </div>
        ))}
      </>
    );
  }

  if (type === 'row') {
    // CustomerRow table row skeleton
    return (
      <>
        {skeletons.map((_, i) => (
          <tr key={i} className="animate-pulse border-b border-gray-100">
            <td className="px-6 py-4">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-gray-200 rounded-full mr-4" />
                <div>
                  <div className="h-4 bg-gray-200 rounded w-32 mb-1" />
                  <div className="h-3 bg-gray-200 rounded w-24" />
                </div>
              </div>
            </td>
            <td className="px-6 py-4">
              <div className="h-4 bg-gray-200 rounded w-16" />
            </td>
            <td className="px-6 py-4">
              <div className="h-4 bg-gray-200 rounded w-20" />
            </td>
            <td className="px-6 py-4 text-right">
              <div className="h-3 bg-gray-200 rounded w-20 mx-auto" />
            </td>
          </tr>
        ))}
      </>
    );
  }

  // Default card (Orders/Product)
  return (
    <>
      {skeletons.map((_, i) => (
        <div key={i} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 animate-pulse h-20 flex justify-between">
          <div>
            <div className="h-4 bg-gray-200 rounded w-48 mb-2" />
            <div className="h-3 bg-gray-200 rounded w-24" />
          </div>
          <div className="flex flex-col items-end space-y-1">
            <div className="h-5 bg-gray-200 rounded w-16" />
            <div className="h-5 w-16 bg-gray-200 rounded-full" />
          </div>
        </div>
      ))}
    </>
  );
};

export default LoadingSkeleton;

