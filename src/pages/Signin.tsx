// pages/Signin.tsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';

const Signin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#0063CF] text-sm mb-6">
          <ArrowLeft className="w-4 h-4" />
          <span>Garuka</span>
        </Link>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">irembo<span className="text-[#0063CF]">Gov</span></h1>
            <p className="text-gray-500 text-sm mt-1">Kwinjira muri konti yawe</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Imeri cyangwa Nomero y'Indangamuntu</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#0063CF] focus:ring-1 focus:ring-[#0063CF] text-sm" 
                placeholder="nkunda@irembo.gov.rw" 
                required 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Ijambobanga</label>
              <div className="relative">
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#0063CF] focus:ring-1 focus:ring-[#0063CF] text-sm pr-10" 
                  placeholder="••••••••" 
                  required 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)} 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-3.5 h-3.5 text-[#0063CF] rounded border-gray-300 focus:ring-[#0063CF]" />
                <span className="text-xs text-gray-600">Nibukire</span>
              </label>
              <a href="#" className="text-xs text-[#0063CF] hover:text-[#0052a8]">Wibagiwe ijambobanga?</a>
            </div>

            <button type="submit" className="w-full bg-[#0063CF] hover:bg-[#0052a8] text-white font-medium py-2.5 rounded-md transition text-sm">
              Kwinjira
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Nta konti ufite? <Link to="/signup" className="text-[#0063CF] hover:text-[#0052a8] font-medium">Iyandikishe</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signin;