import { useState } from "react";
import { useTranslation } from "../i18n";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, language, setLanguage } = useTranslation();

  return (
    <nav className="bg-iremboBlue text-white px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <img src="/logo.svg" alt="IremboGov" className="h-8" />
        <span className="font-bold text-lg">IremboGov</span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-6">
        <a href="#" className="hover:underline">{t('supportCenter')}</a>
        <a href="#" className="hover:underline">{t('signUp')}</a>
        <a href="#" className="hover:underline">{t('logIn')}</a>
        <button className="bg-white text-iremboBlue px-4 py-2 rounded font-semibold">
          {t('findApplications')}
        </button>
        <select
          className="bg-transparent border-none text-white"
          value={language}
          onChange={(e) => setLanguage(e.target.value as any)}
        >
          <option value="English">English</option>
          <option value="Kinyarwanda">Kinyarwanda</option>
          <option value="Francais">Francais</option>
        </select>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-white"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-iremboBlue text-white flex flex-col items-center gap-4 py-4 md:hidden">
          <a href="#">{t('supportCenter')}</a>
          <a href="#">{t('signUp')}</a>
          <a href="#">{t('logIn')}</a>
          <button className="bg-white text-iremboBlue px-4 py-2 rounded font-semibold">
            {t('findApplications')}
          </button>
          <select
            className="bg-transparent border-none text-white"
            value={language}
            onChange={(e) => setLanguage(e.target.value as any)}
          >
            <option value="English">English</option>
            <option value="Kinyarwanda">Kinyarwanda</option>
            <option value="Francais">Francais</option>
          </select>
        </div>
      )}
    </nav>
  );
}
