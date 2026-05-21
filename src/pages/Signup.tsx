// pages/Signup.tsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/signin');
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-lg mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#0063CF] text-sm mb-6">
          <ArrowLeft className="w-4 h-4" />
          <span>Garuka</span>
        </Link>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">irembo<span className="text-[#0063CF]">Gov</span></h1>
            <p className="text-gray-500 text-sm mt-1">Kora konti nshya</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Izina ryose <span className="text-red-500">*</span></label>
              <input type="text" name="fullName" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#0063CF] focus:ring-1 focus:ring-[#0063CF] text-sm" placeholder="Nkunda Rwanda" required />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Imeri <span className="text-red-500">*</span></label>
              <input type="email" name="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#0063CF] focus:ring-1 focus:ring-[#0063CF] text-sm" placeholder="nkunda@irembo.gov.rw" required />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Nomero ya terefone <span className="text-red-500">*</span></label>
              <input type="tel" name="phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#0063CF] focus:ring-1 focus:ring-[#0063CF] text-sm" placeholder="0788 000 000" required />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Ijambobanga <span className="text-red-500">*</span></label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#0063CF] focus:ring-1 focus:ring-[#0063CF] text-sm pr-10" placeholder="••••••••" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Emeza ijambobanga <span className="text-red-500">*</span></label>
              <div className="relative">
                <input type={showConfirmPassword ? 'text' : 'password'} name="confirmPassword" value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} className="w-full px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#0063CF] focus:ring-1 focus:ring-[#0063CF] text-sm pr-10" placeholder="••••••••" required />
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} className="mt-0.5 w-3.5 h-3.5 text-[#0063CF] rounded border-gray-300 focus:ring-[#0063CF]" />
              <span className="text-xs text-gray-600">Nemeye <a href="#" className="text-[#0063CF] hover:underline">Amategeko n'amahame</a></span>
            </label>

            <button type="submit" className="w-full bg-[#0063CF] hover:bg-[#0052a8] text-white font-medium py-2.5 rounded-md transition text-sm mt-4">
              Iyandikishe
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Usanzwe ufite konti? <Link to="/signin" className="text-[#0063CF] hover:text-[#0052a8] font-medium">Kwinjira</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;