import { Link } from 'react-router';
import PasswordInput from '../Components/PasswordInput';

export default function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-sm w-full">
        <h2 className="text-2xl font-bold text-center mb-6">
          Create Your Account
        </h2>

        <form>
          <div className="mb-4">
            <label className="text-gray-700 text-sm mb-1 block">
              User Name
            </label>
            <input
              type="text"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-black outline-none"
              required
            />
          </div>

          <div className="mb-4">
            <label className="text-gray-700 text-sm mb-1 block">Email</label>
            <input
              type="email"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-black outline-none"
              required
            />
          </div>

          <PasswordInput label="Password" name="password" />
          <PasswordInput label="Confirm Password" name="confirmPassword" />

          <div className="flex items-center gap-2 my-4">
            <input type="checkbox" className="h-4 w-4" />
            <p className="text-gray-600 text-sm">
              I have read & agreed to Jotter Terms & Condition
            </p>
          </div>

          <button className="w-full bg-black text-white py-3 rounded-full font-semibold">
            Sign Up
          </button>
        </form>

        <p className="text-center mt-4 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold underline">
            Log In
          </Link>
        </p>

        <div className="flex items-center my-4">
          <div className="flex-grow h-px bg-gray-300" />
          <span className="px-2 text-gray-500">or</span>
          <div className="flex-grow h-px bg-gray-300" />
        </div>

        <button className="w-full border py-3 rounded-full flex items-center justify-center gap-2">
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            className="w-5"
          />
          Sign Up With Google
        </button>
      </div>
    </div>
  );
}
