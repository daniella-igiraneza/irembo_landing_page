import React, { useState } from 'react';

const translations = {
  Kinyarwanda: {
    notification: "Igishya! Umwaka wa mituweli 2026/2027 watangiye. Ishyurira umuryango wawe",
    here: "hano",
    help: "Ahatangirwa ubufasha",
    signup: "Iyandikishe",
    login: "Kwinjira",
    searchDoc: "Shaka dosiye",
    language: "Kinyarwanda",
    welcome: "Murakaza neza",
    searchPlaceholder: "Gushakisha serivisi",
    heroSubtext: "Shakisha serivisi, amadosiye, n'ibikorwa by'ingenzi",
    infoTitle: "Serivisi ziboneka ku rubuga IremboGov rwavuguruwe",
    infoText: "Sura urubuga IremboGov rwavuguruwe hashingiwe ku bitekerezo mwaduhaye! Tubafitiye n'ibindi bishya bigamije kuborohereza gusaba serivisi za leta!",
    explore: "Gerageza",
    copyright: "Uburenganzira bwose burazigamwa",
    tagline: "Guhuza serivisi za leta n'abaturage",
    loginTitle: "Kwinjira",
    signupTitle: "Iyandikishe",
    email: "E-mail",
    password: "Ijambobanga",
    fullName: "Izina ryuzuye",
    back: "Gara inyuma",
    logout: "Sohora",
    bonjour: "Murakaza neza",
  },
  English: {
    notification: "New! Fiscal year 2026/2027 has started. Update your family",
    here: "here",
    help: "Help Center",
    signup: "Sign Up",
    login: "Sign In",
    searchDoc: "Search Document",
    language: "English",
    welcome: "Welcome",
    searchPlaceholder: "Search for services",
    heroSubtext: "Search for services, documents, and important activities",
    infoTitle: "Services on the upgraded IremboGov",
    infoText: "Experience the upgraded IremboGov! With new features and a smoother experience shaped by your feedback, the journey just keeps getting better—stay tuned for more!",
    explore: "Explore",
    copyright: "All rights reserved",
    tagline: "Connecting government services with citizens",
    loginTitle: "Sign In",
    signupTitle: "Sign Up",
    email: "Email",
    password: "Password",
    fullName: "Full Name",
    back: "Go Back",
    logout: "Logout",
    bonjour: "Welcome",
  }
};

const categories = [
  {
    titleKiny: 'Umuryango',
    titleEng: 'Family',
    itemsKiny: [
      'Serivisi z\'Ubutane',
      'Kwemeza ko umuntu ari imfubyi',
      'Icyemezo cy\'izungura',
      'Icyemezo cy\'imibanire y\'abashyingiranwe',
      'Serivisi z\'amavuko',
      'Serivisi z\'ishyingirwa',
    ],
    itemsEng: [
      'Social Services',
      'Orphan Verification',
      'Certificate of Succession',
      'Marriage Certificate',
      'Birth Services',
      'Wedding Services',
    ],
  },
  {
    titleKiny: 'Abinjira N\'abasohoka',
    titleEng: 'Immigration & Emigration',
    itemsKiny: [
      'Gusubirana ubwenegihugu nyarwanda',
      'Ubwenegihugu nyarwanda butangwa',
      'Uburenganzira bwo kugera mu nkambi y\'impunzi',
      'Gusaba urwandiko rw\'inzira rw\'impunzi',
      'Kujyanwa mu nkambi z\'impunzi cyangwa kuvanwayo',
      'Gusaba urwandiko rw\'urugendo rwihutirwa',
    ],
    itemsEng: [
      'Rwandan nationality restoration',
      'Rwandan nationality issuance',
      'Access to refugee camp',
      'Refugee travel document request',
      'Transfer to/from refugee camps',
      'Emergency travel document',
    ],
  },
  {
    titleKiny: 'Irangamimerere',
    titleEng: 'Identification',
    itemsKiny: [
      'Gusaba Indangamuntu',
      'Gusimbuza Indangamuntu Yatakaye',
      'Kwemeza imyirondoro y\'indangamuntu',
      'Icyemezo cy\'umwirondoro wuzuye',
      'Icyemezo cyo guhinduza izina',
    ],
    itemsEng: [
      'ID card application',
      'Replace lost ID card',
      'Digital ID verification',
      'Full identification certificate',
      'Name change certificate',
    ],
  },
  {
    titleKiny: 'Ubutaka',
    titleEng: 'Land',
    itemsKiny: [
      'Kuvugurura imbibi no gukosora ubuso',
      'Kwandikisha no gucamo ibice inyubako',
      'Kongera cyangwa kuvana uwo mwashakanye',
      'Gukosoza amakuru mu gitabo cy\'ubutaka',
      'Kwandikisha ubutaka butabaruwe',
    ],
    itemsEng: [
      'Update boundaries and correct surface area',
      'Register and divide buildings',
      'Add or remove spouse from land registry',
      'Correct land registry information',
      'Register unregistered land',
    ],
  },
];

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [language, setLanguage] = useState<'Kinyarwanda' | 'English'>('Kinyarwanda');

  const t = translations[language];

  const handleLogin = (email: string, password: string) => {
    if (email && password) {
      setIsLoggedIn(true);
      setUserName(email.split('@')[0]);
      setIsLoginOpen(false);
    }
  };

  const handleSignup = (name: string, email: string, password: string) => {
    if (name && email && password) {
      setIsLoggedIn(true);
      setUserName(name);
      setIsSignupOpen(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
  };

  const filteredCategories = categories.filter((category) => {
    const title = language === 'Kinyarwanda' ? category.titleKiny : category.titleEng;
    const items = language === 'Kinyarwanda' ? category.itemsKiny : category.itemsEng;
    return title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      items.some((item) => item.toLowerCase().includes(searchQuery.toLowerCase()));
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Top Yellow Bar */}
      <div className="bg-yellow-400 text-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-2">
          <div className="flex items-center gap-2 text-sm">
            <span>🔔</span>
            <span>{t.notification}</span>
            <a href="#" className="font-semibold underline text-blue-800">{t.here}</a>
          </div>
        </div>
      </div>

      {/* BLUE HEADER & HERO SECTION */}
      <div className="bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-5">
          {/* Top Navigation */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">irembo</span>
              <span className="text-xs font-semibold text-blue-200 tracking-wider">GOV</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-blue-100 hover:text-white">{t.help}</a>
              {!isLoggedIn ? (
                <>
                  <button onClick={() => setIsSignupOpen(true)} className="text-sm text-blue-100 hover:text-white">{t.signup}</button>
                  <button onClick={() => setIsLoginOpen(true)} className="text-sm text-blue-100 hover:text-white">{t.login}</button>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-blue-100">{t.bonjour}, {userName}!</span>
                  <button onClick={handleLogout} className="text-sm text-red-300 hover:text-red-200">{t.logout}</button>
                </div>
              )}
              <button className="bg-white/20 px-4 py-2 rounded-full text-sm text-white hover:bg-white/30">{t.searchDoc}</button>
              <button 
                onClick={() => setLanguage(language === 'Kinyarwanda' ? 'English' : 'Kinyarwanda')}
                className="flex items-center gap-1 text-sm text-blue-100 hover:text-white"
              >
                <span>🌐</span> {t.language}
              </button>
            </div>
          </div>

          {/* Hero Section - Centered on Blue Background */}
          <div className="text-center py-12">
            <h1 className="text-5xl font-semibold">{t.welcome}</h1>
            <p className="text-blue-100 mt-2">{t.heroSubtext}</p>
            <div className="max-w-xl mx-auto mt-6">
              <div className="flex items-center gap-3 bg-white rounded-full px-5 py-3 shadow-md">
                <span className="text-gray-400">🔍</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="flex-1 outline-none text-gray-700 placeholder:text-gray-400"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Info Card */}
        <div className="bg-gray-50 rounded-2xl p-6 mb-10">
          <div className="flex justify-between items-start flex-wrap gap-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">{t.infoTitle}</h2>
              <p className="text-gray-600 mt-2 max-w-2xl">{t.infoText}</p>
            </div>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-blue-700">
              {t.explore} →
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-8">
          {filteredCategories.map((category) => {
            const title = language === 'Kinyarwanda' ? category.titleKiny : category.titleEng;
            const items = language === 'Kinyarwanda' ? category.itemsKiny : category.itemsEng;
            return (
              <div key={title}>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">{title}</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2">
                  {items.map((item) => (
                    <div key={item} className="text-sm text-gray-700 py-2 border-b border-gray-100">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 mt-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-500">© 2025 IremboGov. {t.copyright}</p>
          <p className="text-xs text-gray-400 mt-1">{t.tagline}</p>
        </div>
      </footer>

      {/* Login Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">{t.loginTitle}</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              const form = e.target as HTMLFormElement;
              const email = (form.elements.namedItem('email') as HTMLInputElement).value;
              const password = (form.elements.namedItem('password') as HTMLInputElement).value;
              handleLogin(email, password);
            }}>
              <input type="email" name="email" placeholder={t.email} className="w-full p-3 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
              <input type="password" name="password" placeholder={t.password} className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
              <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">{t.login}</button>
            </form>
            <button onClick={() => setIsLoginOpen(false)} className="w-full mt-3 text-gray-500 py-2 hover:text-gray-700">{t.back}</button>
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {isSignupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">{t.signupTitle}</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              const form = e.target as HTMLFormElement;
              const name = (form.elements.namedItem('name') as HTMLInputElement).value;
              const email = (form.elements.namedItem('email') as HTMLInputElement).value;
              const password = (form.elements.namedItem('password') as HTMLInputElement).value;
              handleSignup(name, email, password);
            }}>
              <input type="text" name="name" placeholder={t.fullName} className="w-full p-3 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
              <input type="email" name="email" placeholder={t.email} className="w-full p-3 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
              <input type="password" name="password" placeholder={t.password} className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
              <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">{t.signup}</button>
            </form>
            <button onClick={() => setIsSignupOpen(false)} className="w-full mt-3 text-gray-500 py-2 hover:text-gray-700">{t.back}</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;