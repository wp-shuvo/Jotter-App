import React, { useState } from 'react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../Firebase/firebase.init';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    try {
      await sendPasswordResetEmail(auth, email);
      setMessage('Check your email for the reset link.');
    } catch (err) {
      setError(err.message || 'Failed to send reset email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-gray-50">
      <div className="max-w-sm w-full text-center bg-white p-8 rounded-xl shadow-md">
        {/* Title */}
        <h2 className="text-2xl font-bold mb-2">Forgot Your Password?</h2>
        <p className="text-gray-500 mb-8">
          Please enter your email to reset <br /> your password.
        </p>

        <form onSubmit={handleSubmit}>
          {/* Email Input */}
          <div className="mb-6">
            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-black outline-none"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-full font-semibold disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Get Verification Code'}
          </button>
        </form>

        {/* Feedback Messages */}
        {message && <p className="mt-4 text-green-600">{message}</p>}
        {error && <p className="mt-4 text-red-600">{error}</p>}

        {/* Back to Login */}
        <p className="mt-6 text-gray-500">
          Remember your password?{' '}
          <a href="/login" className="text-black font-semibold underline">
            Back to Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
