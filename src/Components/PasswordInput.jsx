import React, { useState } from 'react';

export default function PasswordInput({ label, name }) {
  const [show, setShow] = useState(false);

  return (
    <div className="mb-4">
      <label className="block text-gray-700 text-sm mb-1">{label}</label>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          name={name}
          className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-black outline-none"
          required
        />
        <span
          onClick={() => setShow(!show)}
          className="absolute right-4 top-3 cursor-pointer text-gray-500"
        >
          {show ? '🙈' : '👁️'}
        </span>
      </div>
    </div>
  );
}
