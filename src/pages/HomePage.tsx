// pages/HomePage.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, Send, Bell, Globe, ArrowUpRight, RotateCcw, Heart, Instagram, Facebook, Linkedin } from 'lucide-react';

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [currentLanguage, setCurrentLanguage] = useState('Kinyarwanda');
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{text: string, isUser: boolean}[]>([
    { text: "Muraho! Ngufashe iki uyu munsi?", isUser: false }
  ]);

  const suggestedQuestions = [
    "Kwishura amande yo mu muhanda",
    "Kureba aho dosiye yanjye igeze",
    "Uko wavugurura viza yanjye",
    "Uko wahindura amazina ku butaka",
    "Utazi aho wahera? Ushobora kubaza..."
  ];

  const handleSendMessage = () => {
    if (!aiMessage.trim()) return;
    setChatMessages(prev => [...prev, { text: aiMessage, isUser: true }]);
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        text: "Urakoze ikibazo cyawe. Twakwifuriza gukomeza ubwiza. Washobora gusura urubuga rwacu kuri serivisi zirebana n'ikibazo cyawe cyangwa ukavugana n'umukozi wacu.", 
        isUser: false 
      }]);
    }, 1000);
    setAiMessage('');
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Nunito Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      
      {/* FIXED Yellow Banner - Always Stays at Top */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-yellow-400 border-b-4 border-yellow-500 px-4 py-3">
        <div className="max-w-full flex items-center justify-center gap-2 text-sm font-medium text-gray-800">
          <Bell className="w-5 h-5 text-blue-600" />
          <span>Igishya!</span>
          <span>Umwaka wa mituweli 2026/2027 watangiye. Ishyurira umuryango wawe</span>
          <a href="#" className="font-bold underline hover:text-blue-600">hano</a>
        </div>
      </div>

      {/* FIXED Blue Navigation Bar */}
      <div className="fixed top-12 left-0 right-0 z-40 bg-blue-600 text-white px-4 py-4 border-b-4 border-blue-700">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold flex items-center gap-1">
            <span>irembo</span>
            <span className="font-light text-gray-200">Gov</span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-8 text-sm">
            <Link to="/" className="flex items-center gap-2 hover:text-yellow-300 transition">
              <span>●</span>
              <span>Ahatangirwa ubufasha</span>
            </Link>
            <Link to="/signup" className="flex items-center gap-2 hover:text-yellow-300 transition">
              <span>👤</span>
              <span>Iyandikishe</span>
            </Link>
            <Link to="/signin" className="flex items-center gap-2 hover:text-yellow-300 transition">
              <span>→</span>
              <span>Kwinjira</span>
            </Link>
            <div className="flex items-center gap-2 hover:text-yellow-300 transition cursor-pointer">
              <Search className="w-4 h-4" />
              <span>Shaka dosiye</span>
            </div>
          </div>

          {/* Language Selector with Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLanguageDropdownOpen(!languageDropdownOpen)}
              className="flex items-center gap-2 bg-blue-500 px-3 py-2 rounded hover:bg-blue-400 transition cursor-pointer"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm">{currentLanguage}</span>
              <span className="text-xs">▼</span>
            </button>
            
            {/* Dropdown Menu */}
            {languageDropdownOpen && (
              <div className="absolute top-full right-0 mt-1 bg-white text-gray-800 rounded shadow-lg z-50 w-40">
                <button
                  onClick={() => {
                    setCurrentLanguage('English');
                    setLanguageDropdownOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 transition text-sm"
                >
                  English
                </button>
                <button
                  onClick={() => {
                    setCurrentLanguage('Francais');
                    setLanguageDropdownOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 transition text-sm border-t border-gray-200"
                >
                  Francais
                </button>
                <button
                  onClick={() => {
                    setCurrentLanguage('Kinyarwanda');
                    setLanguageDropdownOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 transition text-sm border-t border-gray-200"
                >
                  Kinyarwanda
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* BLUE HERO SECTION */}
      <div className="bg-gradient-to-b from-blue-600 to-blue-500 text-white pt-32 pb-16 px-4 mt-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-12">Murakaza neza</h1>
          
          {/* Large Search Box */}
          <div className="relative max-w-2xl mx-auto mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Gushakisha serivisi"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-800 text-lg"
            />
          </div>
        </div>
      </div>

      {/* WHITE CONTENT SECTION */}
      <main className="bg-white px-4 py-8">
        <div className="max-w-6xl mx-auto">
          
          {/* Description Box */}
          <div className="bg-blue-100 border-l-4 border-blue-600 rounded-lg p-6 mb-8 flex gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">📧</span>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800 mb-2">Serivisi ziboneka ku rubuga IremboGov rwavuguruwe</h3>
              <p className="text-sm text-gray-700 mb-3">Sura urubuga IremboGov rwavuguruwe hashingiwe ku bitekerezo mwaduhaye! Tubafitiye n'ibindi bishya bigamije kuborohereza gusaba serivisi za leta!</p>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium flex items-center gap-2 transition">
                Fungura
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Umuryango Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Umuryango</h2>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Serivisi z'Ubutane</h3>
                <p className="text-sm text-gray-600">Kwemeza ko umuntu ari imfubyi</p>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Icyemezo cy'izungura</h3>
                <p className="text-sm text-gray-600">Icyemezo cy'imibanire y'abashyingiranwe</p>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Serivisi z'amavuko</h3>
                <p className="text-sm text-gray-600">Serivisi z'ishyingirwa</p>
              </div>
            </div>
          </div>

          {/* Abinjira N'abasohoka Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Abinjira N'abasohoka</h2>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Gusubirana ubwenegihugu nyarwanda</li>
                  <li className="text-gray-700">Ubwenegihugu butangwa</li>
                  <li className="text-gray-700">Uburenganzira bwo kugera mu nkambi y'impunzi</li>
                  <li className="text-gray-700">Gusaba urwandiko rw'inzira rw'impunzi</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Icyemezo cyo guhinduza izina</li>
                  <li className="text-gray-700">Gusaba pasiporo ya serivisi</li>
                  <li className="text-gray-700">Serivisi CEPGL</li>
                  <li className="text-gray-700">Ubwenegihugu bw'U Rwanda</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Gusaba pasiporo mu buryo bw'ikoranabuhanga</li>
                  <li className="text-gray-700">Urwandiko rw'inzira</li>
                  <li className="text-gray-700">Gusaba Viza</li>
                  <li className="text-gray-700">Impushya</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Ubutaka Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Ubutaka</h2>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Kuvugurura imbibi no gukosora ubuso</li>
                  <li className="text-gray-700">Kwandikisha no gucamo ibice inyubako inzu zo guturamo</li>
                  <li className="text-gray-700">Kongera cyangwa kuvana uwo mwashakanye muri rejisitiri y'ubutaka</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Gukosoza amakuru mu gitabo cy'inyandiko z'ubutaka</li>
                  <li className="text-gray-700">Kwandikisha ubutaka butabaruwe</li>
                  <li className="text-gray-700">Gushyira umukono wa Noteri ku masezerano y'inguzanyo</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Iherekenya ry'uburenganzira ku butaka</li>
                  <li className="text-gray-700">Guhuza ubutaka</li>
                  <li className="text-gray-700">Kugabanya ubutaka</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Polisi Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Polisi</h2>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Gusaba kopi y'uruhushya rwo gutwara ibinyabiziga</li>
                  <li className="text-gray-700">Uruhushya rwo gukora urugendo</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Ibaruwa isaba guhabwa indangamuntu muri NIDA</li>
                  <li className="text-gray-700">Ibaruwa isaba guhabwa pasiporo ya serivisi</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Uruhushya rwo kwakira ibibirori bya siporo</li>
                  <li className="text-gray-700">Inkunga ya Tekiniki kw'Iterambere ry'Ibikorwa Remezo</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Siporo Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Siporo</h2>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Uruhushya rwo gukora siporo ku banyeshuri b'abakinnyi</li>
                  <li className="text-gray-700">Uruhushya rwo gukora urugendo</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Ibaruwa isaba guhabwa indangamuntu muri NIDA</li>
                  <li className="text-gray-700">Ibaruwa isaba guhabwa pasiporo ya serivisi</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Uruhushya rwo kwakira ibibirori bya siporo</li>
                  <li className="text-gray-700">Inkunga ya Tekiniki kw'Iterambere ry'Ibikorwa Remezo</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Ubushakashatsi N'ibarurishamibare Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Ubushakashatsi N'ibarurishamibare</h2>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Uruhushya rwa Visa y'ubushakashatsi</li>
                  <li className="text-gray-700">Kwemeza kongerera igihe cy'ubushakashatsi</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Raporo yo gutangaza ubushakashatsi</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Raporo yo gutangaza ubushakashatsi</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Serivisi Za Ministeri Y'ububanyi N'amahanga */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Serivisi Za Ministeri Y'ububanyi N'amahanga</h2>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Gusaba kwemeza ibyangombwa biva mu mahanga bizakoreshwa mu Rwanda</li>
                  <li className="text-gray-700">Gusaba gusonerwa imisoro ku mitungo bwite y'Abanyarwanda bataha bava mu mahanga</li>
                  <li className="text-gray-700">Gusaba ibaruwa yifashishwa mugusaba purake diporomatike</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Gusaba icyemezo gihabwa abanyaryanda baba mumahanga bizakorwa visa n'abakazl ba leta bagiye mu kuba mu Rwanda</li>
                  <li className="text-gray-700">Gusaba ibaruwa yifashishwa mugusaba purake diporomatike</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Gusaba ibaruwa yifashishwa mu gusaba visa n'abakozi ba leta bagiye mu kuba mu mahanga</li>
                  <li className="text-gray-700">Gusaba ibaruwa yifashishwa mugusaba purake diporomatike n'aba diplomati mugusaba visa cyangwa uruhushya rwo kuba mu mahanga</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Intambi N'ibishashi Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Intambi N'ibishashi</h2>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Uruhushya rwo guturitsa urufaya rw'ibishashi by'umuriro</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Uruhushya rwo gutumiza ibishashi hanze y'igihugu</li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2 text-sm">
                  <li className="text-gray-700">Uruhushya rwo kwinjiza intambi mugihugu</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Kwandikisha Inama N'ibirori Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Kwandikisha Inama N'ibirori</h2>
            <div>
              <ul className="space-y-2 text-sm">
                <li className="text-gray-700">Kwiyandikisha itama ya NCST</li>
              </ul>
            </div>
          </div>

          {/* Footer */}
          <footer className="border-t border-gray-300 pt-8 pb-6 text-center">
            <p className="text-sm text-gray-600 mb-3">Uburenganzira bw'Irembo 2026 burubahirizwa</p>
            <div className="flex items-center justify-center gap-6 text-sm text-blue-600 flex-wrap">
              <a href="#" className="hover:underline">Ahatangirwa ubufasha</a>
              <span className="text-gray-400">●</span>
              <a href="#" className="flex items-center gap-1 hover:underline">
                Sura IremboPlus
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <span className="text-gray-400">●</span>
              <a href="#" className="hover:underline">Dukurikire kuri</a>
              <span className="text-gray-400">●</span>
              <a href="#" className="hover:underline">Amabwiriza ku mikoreshezwe</a>
              <span className="text-gray-400">●</span>
              <a href="#" className="hover:underline">Uko sisitemu ihagaze</a>
            </div>
            <div className="flex items-center justify-center gap-4 mt-4">
              <Heart className="w-4 h-4 text-gray-400" />
              <Instagram className="w-4 h-4 text-gray-400" />
              <Facebook className="w-4 h-4 text-gray-400" />
              <Linkedin className="w-4 h-4 text-gray-400" />
            </div>
          </footer>
        </div>
      </main>

      {/* LEFT SIDE FLOATING BUTTON */}
      <button
        onClick={() => setAiChatOpen(!aiChatOpen)}
        className="fixed left-6 bottom-8 z-30 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:rounded-full hover:px-4 group"
        style={{
          width: '64px',
          height: '64px',
        }}
        onMouseEnter={(e) => {
          const btn = e.currentTarget;
          btn.style.width = '200px';
          btn.style.borderRadius = '50px';
        }}
        onMouseLeave={(e) => {
          const btn = e.currentTarget;
          btn.style.width = '64px';
          btn.style.borderRadius = '50%';
        }}
      >
        <RotateCcw className="w-6 h-6 flex-shrink-0" />
        <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium whitespace-nowrap">
          Baza Irembo AI
        </span>
      </button>

      {/* AI Chat Modal */}
      {aiChatOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="relative w-96 bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden">
            <div className="bg-blue-600 text-white p-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold">BAZA Irembo AI</span>
                <button onClick={() => setAiChatOpen(false)} className="text-white/80 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="h-96 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-3">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-lg ${msg.isUser ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-700'}`}>
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-3 bg-white border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiMessage}
                  onChange={(e) => setAiMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Andika ikibazo..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;