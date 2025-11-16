import React from 'react';
import { Link } from 'react-router';
import { Home, Folder, Image as ImgIcon, FileText, Plus } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="min-h-screen max-w-xl mx-auto flex flex-col bg-white">
      {/* Top Section */}
      <div className="px-5 pt-6">
        <h1 className="text-3xl font-bold">Jotter</h1>

        {/* Search Bar */}
        <div className="mt-4">
          <input
            type="text"
            placeholder="Search here"
            className="w-full border rounded-xl px-4 py-3 bg-[#f4f4f5] outline-none"
          />
        </div>

        {/* Storage Card */}
        <div className="mt-6 p-4 bg-[#f4f4f5] rounded-xl">
          <div className="flex items-center gap-3">
            <div className="text-4xl">🗂️</div>
            <div>
              <p className="font-semibold">Your storage: 15.00 GB</p>
              <p className="text-xs text-gray-600">Used: 9.50GB</p>
              <p className="text-xs text-gray-600">Available: 5.50GB</p>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 gap-3 mt-5">
          {/* Notes */}
          <Link className="p-4 rounded-xl border flex flex-col">
            <div className="text-yellow-500 text-3xl">📝</div>
            <p className="font-semibold mt-2">Note</p>
            <p className="text-xs text-gray-500">Total items: 15</p>
          </Link>

          {/* Images */}
          <Link className="p-4 rounded-xl border flex flex-col">
            <div className="text-green-500 text-3xl">🖼️</div>
            <p className="font-semibold mt-2">Images</p>
            <p className="text-xs text-gray-500">Total items: 33</p>
          </Link>

          {/* PDF */}
          <Link className="p-4 rounded-xl border flex flex-col">
            <div className="text-red-500 text-3xl">📄</div>
            <p className="font-semibold mt-2">PDF</p>
            <p className="text-xs text-gray-500">Total items: 8</p>
          </Link>

          {/* Folder */}
          <Link className="p-4 rounded-xl border flex flex-col">
            <Folder className="text-indigo-500" size={32} />
            <p className="font-semibold mt-2">Folder</p>
            <p className="text-xs text-gray-500">Total items: 5</p>
          </Link>
        </div>

        {/* Recent */}
        <div className="mt-8">
          <p className="font-semibold text-lg">Recent</p>

          {/* Sample Recent Items */}
          <div className="mt-3 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ImgIcon className="text-green-600" />
                <div>
                  <p className="font-medium">image_123</p>
                  <p className="text-xs text-gray-500">June 26, 2025</p>
                </div>
              </div>
              <button className="text-xl">⋮</button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Folder className="text-yellow-500" />
                <div>
                  <p className="font-medium">Folder1</p>
                  <p className="text-xs text-gray-500">July 2, 2025</p>
                </div>
              </div>
              <button className="text-xl">⋮</button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="text-blue-500" />
                <div>
                  <p className="font-medium">Note bd</p>
                  <p className="text-xs text-gray-500">April 15, 2025</p>
                </div>
              </div>
              <button className="text-xl">⋮</button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Add Button */}
      <button className="fixed bottom-20 right-6 bg-black text-white p-4 rounded-full shadow-lg">
        <Plus size={28} />
      </button>

      {/* Bottom Navigation */}
      <div className="mt-auto border-t bg-white flex justify-around py-3">
        <button className="text-black flex flex-col items-center">
          <Home size={22} />
          <span className="text-xs">Home</span>
        </button>

        <button className="text-gray-500 flex flex-col items-center">
          <Folder size={22} />
          <span className="text-xs">Folder</span>
        </button>

        <button className="text-gray-500 flex flex-col items-center">
          <ImgIcon size={22} />
          <span className="text-xs">Images</span>
        </button>

        <button className="text-gray-500 flex flex-col items-center">
          <FileText size={22} />
          <span className="text-xs">Notes</span>
        </button>
      </div>
    </div>
  );
};

export default HomePage;
