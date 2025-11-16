import React from 'react';
import { Outlet } from 'react-router';

const MainLayouts = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1 bg-[#e8e8e8]">
        {/* use on product p-4 md:px-16 md:py-8 */}
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayouts;
