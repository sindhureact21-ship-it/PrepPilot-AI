import { FaEnvelope, FaLock } from "react-icons/fa";

function Login() {
  return (
    <div className="min-h-screen bg-slate-950 flex justify-center items-center">
      <div className="bg-slate-900 p-8 rounded-2xl shadow-2xl w-[400px]">

        <h1 className="text-3xl font-bold text-center text-white mb-8">
          Welcome Back 👋
        </h1>

        <div className="mb-5">
          <label className="text-gray-300">Email</label>

          <div className="flex items-center bg-slate-800 mt-2 rounded-lg px-3">
            <FaEnvelope className="text-gray-400" />

            <input
              type="email"
              placeholder="Enter Email"
              className="bg-transparent w-full p-3 outline-none text-white"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="text-gray-300">Password</label>

          <div className="flex items-center bg-slate-800 mt-2 rounded-lg px-3">
            <FaLock className="text-gray-400" />

            <input
              type="password"
              placeholder="Enter Password"
              className="bg-transparent w-full p-3 outline-none text-white"
            />
          </div>
        </div>

        <button className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg text-white font-semibold">
          Login
        </button>

      </div>
    </div>
  );
}

export default Login;