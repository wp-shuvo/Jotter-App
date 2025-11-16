import { useContext, useState } from 'react';
import { Link } from 'react-router';
import PasswordInput from '../Components/PasswordInput';
import { useNavigate } from 'react-router';
import { AuthContext } from '../Context/AuthContext';

export default function Login() {
  const { singInuser, singInWithGoogle, setErrorInvalid } =
    useContext(AuthContext);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleLogin = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setErrorInvalid('');

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      await singInuser(email, password);
      navigate('/home'); // redirect after login
    } catch (err) {
      setError(err.message);
      setErrorInvalid(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      await singInWithGoogle();
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-sm w-full">
        <h2 className="text-2xl font-bold text-center mb-2">
          Continue Your Journey
        </h2>
        <p className="text-center text-gray-600 mb-8">Let's Sign In</p>

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="text-gray-700 text-sm mb-1 block">Email</label>
            <input
              type="email"
              name="email"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-black outline-none"
              required
            />
          </div>

          <PasswordInput label="Password" name="password" />

          <div className="text-right mb-4">
            <Link
              to="/forgotpassword"
              className="text-sm text-gray-600 underline"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            className="w-full bg-black text-white py-3 rounded-full font-semibold"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Log In'}
          </button>

          {error && (
            <p className="text-red-600 text-sm mt-3 text-center">{error}</p>
          )}
        </form>

        <p className="text-center mt-4 text-sm">
          Don’t have an account?{' '}
          <Link to="/register" className="font-semibold underline">
            Sign Up
          </Link>
        </p>

        <div className="flex items-center my-4">
          <div className="flex-grow h-px bg-gray-300" />
          <span className="px-2 text-gray-500">or</span>
          <div className="flex-grow h-px bg-gray-300" />
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full border py-3 rounded-full flex items-center justify-center gap-2"
        >
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            className="w-5"
          />
          Sign In With Google
        </button>
      </div>
    </div>
  );
}
