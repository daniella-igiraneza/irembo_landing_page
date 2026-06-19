import React, { useState } from "react";

const LoginClone = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // simulate redirect like real Irembo auth
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen flex bg-[#f3f6f9]">

      {/* LEFT SIDE (BRAND PANEL) */}
      <div className="hidden md:flex w-1/2 bg-[#0b1f3a] text-white flex-col justify-center px-16">
        <h1 className="text-4xl font-bold mb-4">Irembo Identity</h1>
        <p className="text-sm text-gray-300 leading-relaxed">
          Secure access to Government of Rwanda digital services.
          Sign in using your Irembo account.
        </p>
      </div>

      {/* RIGHT SIDE (LOGIN FORM) */}
      <div className="w-full md:w-1/2 flex items-center justify-center">

        <div className="w-[90%] max-w-md bg-white p-8 rounded shadow-lg border">

          {/* HEADER */}
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">
              irembo<span className="text-blue-600">Gov</span>
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Sign in to continue
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleLogin} className="space-y-4">

            <div>
              <label className="text-xs text-gray-600">Username / Email</label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full border px-3 py-2 rounded mt-1 focus:outline-blue-500"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label className="text-xs text-gray-600">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border px-3 py-2 rounded mt-1 focus:outline-blue-500"
                placeholder="Enter password"
              />
            </div>

            <div className="flex justify-between text-xs text-gray-500">
              <label className="flex items-center gap-1">
                <input type="checkbox" />
                Remember me
              </label>
              <a href="#" className="text-blue-600 hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition"
            >
              Sign In
            </button>

          </form>

          {/* FOOTER */}
          <div className="text-center text-xs text-gray-500 mt-6 space-y-1">
            <p>Need help? Contact support</p>
            <p>© Irembo Identity 2026</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LoginClone;