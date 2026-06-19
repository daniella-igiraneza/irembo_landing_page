// pages/HomePage.tsx
import React, { useEffect, useState } from 'react';
import { useTranslation } from '../i18n';
import { Link } from 'react-router-dom';
import { Search, X, Send, Bell, Globe, ArrowUpRight, RotateCcw, Heart, Instagram, Facebook, Linkedin } from 'lucide-react';

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [currentLanguage, setCurrentLanguage] = useState('English');
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{text: string, isUser: boolean}[]>([
    { text: "Hello! How can I help you today?", isUser: false }
  ]);

  const translations: any = {
    English: {
      bannerNew: "New!",
      bannerText: "The fiscal year 2026/2027 has started. Pay for your family's mutuelle coverage",
      bannerLink: "here",
      supportCenter: "Support Center",
      signUp: "Sign Up",
      logIn: "Log In",
      findApplications: "Find Applications",
      welcome: "Welcome",
      searchPlaceholder: "Search for services",
      askAI: "Ask Irembo AI",
      bazaAI: "BAZA Irembo AI",
      servicesUpgraded: "Services on the upgraded IremboGov",
      servicesText: "Experience the upgraded IremboGov! With new features and a smoother experience shaped by your feedback, the journey just keeps getting better—stay tuned for more!",
      explore: "Explore",
      family: "Family",
      divorceServices: "Divorce Services",
      authentication: "Authentication for an orphan's status",
      certificateSuccession: "Certificate of Succession",
      certificateCohabitation: "Certificate of Cohabitation",
      birthServices: "Birth Services",
      marriageServices: "Marriage Services",
      copyright: "© Copyright Irembo 2026 All rights reserved",
      supportCenterFooter: "Support Center",
      iremboPlus: "Visit the IremboPlus",
      termsOfUse: "Terms of Use",
      systemStatus: "System Status",
      followUs: "Follow us on"
    },
    Kinyarwanda: {
      bannerNew: "Igishya!",
      bannerText: "Umwaka wa mituweli 2026/2027 watangiye. Ishyurira umuryango wawe",
      bannerLink: "hano",
      supportCenter: "Ahatangirwa ubufasha",
      signUp: "Iyandikishe",
      logIn: "Kwinjira",
      findApplications: "Shaka dosiye",
      welcome: "Murakaza neza",
      searchPlaceholder: "Gushakisha serivisi",
      askAI: "Baza Irembo AI",
      bazaAI: "BAZA Irembo AI",
      servicesUpgraded: "Serivisi ziboneka ku rubuga IremboGov rwavuguruwe",
      servicesText: "Sura urubuga IremboGov rwavuguruwe hashingiwe ku bitekerezo mwaduhaye! Tubafitiye n'ibindi bishya bigamije kuborohereza gusaba serivisi za leta!",
      explore: "Fungura",
      family: "Umuryango",
      divorceServices: "Serivisi z'Ubutane",
      authentication: "Kwemeza ko umuntu ari imfubyi",
      certificateSuccession: "Icyemezo cy'izungura",
      certificateCohabitation: "Icyemezo cy'imibanire y'abashyingiranwe",
      birthServices: "Serivisi z'amavuko",
      marriageServices: "Serivisi z'ishyingirwa",
      copyright: "© Copyright Irembo 2026 Uburenganzira burubahirizwa",
      supportCenterFooter: "Ahatangirwa ubufasha",
      iremboPlus: "Sura IremboPlus",
      termsOfUse: "Amabwiriza ku mikoreshezwe",
      systemStatus: "Uko sisitemu ihagaze",
      followUs: "Dukurikire kuri"
    },
    Francais: {
      bannerNew: "Nouveau!",
      bannerText: "L'année fiscale 2026/2027 a commencé. Payez la couverture mutuelle de votre famille",
      bannerLink: "ici",
      supportCenter: "Centre d'Assistance",
      signUp: "S'inscrire",
      logIn: "Se Connecter",
      findApplications: "Chercher les dossiers",
      welcome: "Bienvenue",
      searchPlaceholder: "Rechercher les services",
      askAI: "Demander à Irembo AI",
      bazaAI: "BAZA Irembo AI",
      servicesUpgraded: "Services sur l'IremboGov amélioré",
      servicesText: "Découvrez l'IremboGov amélioré! Avec de nouvelles fonctionnalités et une expérience plus fluide basée sur vos commentaires, le voyage ne fait que s'améliorer!",
      explore: "Explorer",
      family: "Famille",
      divorceServices: "Services de Divorce",
      authentication: "Authentification pour le statut d'orphelin",
      certificateSuccession: "Certificat de Succession",
      certificateCohabitation: "Certificat de Cohabitation",
      birthServices: "Services de Naissance",
      marriageServices: "Services de Mariage",
      copyright: "© Droits d'auteur Irembo 2026 Tous droits réservés",
      supportCenterFooter: "Centre d'Assistance",
      iremboPlus: "Visiter IremboPlus",
      termsOfUse: "Conditions d'utilisation",
      systemStatus: "État du système",
      followUs: "Suivez-nous sur"
    }
  };

  const t = translations[currentLanguage] || translations['English'];

  // Keep this page in sync with the global language selector if changed elsewhere
  const { language: globalLanguage } = useTranslation();
  useEffect(() => {
    if (globalLanguage && globalLanguage !== currentLanguage) {
      setCurrentLanguage(globalLanguage as any);
      // update chat greeting when global language changes
      const greetings: any = {
        English: "Hello! How can I help you today?",
        Kinyarwanda: "Muraho! Ngufashe iki uyu munsi?",
        Francais: "Bonjour! Comment puis-je vous aider?"
      };
      setChatMessages([{ text: greetings[globalLanguage] || greetings['English'], isUser: false }]);
    }
  }, [globalLanguage]);

  const suggestedQuestions = currentLanguage === 'Kinyarwanda' ? [
    "Kwishura amande yo mu muhanda",
    "Kureba aho dosiye yanjye igeze",
    "Uko wavugurura viza yanjye",
    "Uko wahindura amazina ku butaka",
    "Utazi aho wahera? Ushobora kubaza..."
  ] : currentLanguage === 'Francais' ? [
    "Payer les frais de mutuelle",
    "Vérifier l'état de mon dossier",
    "Comment renouveler mon visa",
    "Comment changer de nom sur mes terres",
    "Vous ne savez pas? Vous pouvez demander..."
  ] : [
    "Pay for mutuelle coverage",
    "Check my application status",
    "How to renew my visa",
    "How to change name on land",
    "Don't know? You can ask..."
  ];

  const handleSendMessage = () => {
    if (!aiMessage.trim()) return;
    setChatMessages(prev => [...prev, { text: aiMessage, isUser: true }]);
    setTimeout(() => {
      const responses: any = {
        English: "Thank you for your question. We appreciate your feedback. You can visit our website for services related to your question or speak with our staff.",
        Kinyarwanda: "Urakoze ikibazo cyawe. Twakwifuriza gukomeza ubwiza. Washobora gusura urubuga rwacu kuri serivisi zirebana n'ikibazo cyawe cyangwa ukavugana n'umukozi wacu.",
        Francais: "Merci pour votre question. Nous apprécions vos commentaires. Vous pouvez visiter notre site Web pour les services liés à votre question ou parler avec notre personnel."
      };
      setChatMessages(prev => [...prev, { 
        text: responses[currentLanguage] || responses['English'], 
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
          <span>{t.bannerNew}</span>
          <span>{t.bannerText}</span>
          <a href="#" className="font-bold underline hover:text-blue-600">{t.bannerLink}</a>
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
              <span>{t.supportCenter}</span>
            </Link>
            <Link to="/signup" className="flex items-center gap-2 hover:text-yellow-300 transition">
              <span>👤</span>
              <span>{t.signUp}</span>
            </Link>
            <Link to="/signin" className="flex items-center gap-2 hover:text-yellow-300 transition">
              <span>→</span>
              <span>{t.logIn}</span>
            </Link>
            <div className="flex items-center gap-2 hover:text-yellow-300 transition cursor-pointer">
              <Search className="w-4 h-4" />
              <span>{t.findApplications}</span>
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
                    setChatMessages([{ text: "Hello! How can I help you today?", isUser: false }]);
                    setLanguageDropdownOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 hover:bg-gray-100 transition text-sm ${currentLanguage === 'English' ? 'bg-blue-50 text-blue-600 font-semibold' : ''}`}
                >
                  English
                </button>
                <button
                  onClick={() => {
                    setCurrentLanguage('Francais');
                    setChatMessages([{ text: "Bonjour! Comment puis-je vous aider?", isUser: false }]);
                    setLanguageDropdownOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 hover:bg-gray-100 transition text-sm border-t border-gray-200 ${currentLanguage === 'Francais' ? 'bg-blue-50 text-blue-600 font-semibold' : ''}`}
                >
                  Francais
                </button>
                <button
                  onClick={() => {
                    setCurrentLanguage('Kinyarwanda');
                    setChatMessages([{ text: "Muraho! Ngufashe iki uyu munsi?", isUser: false }]);
                    setLanguageDropdownOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 hover:bg-gray-100 transition text-sm border-t border-gray-200 ${currentLanguage === 'Kinyarwanda' ? 'bg-blue-50 text-blue-600 font-semibold' : ''}`}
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
          <h1 className="text-3xl md:text-4xl font-bold mb-12">{t.welcome}</h1>
          
          {/* Large Search Box */}
          <div className="relative max-w-2xl mx-auto mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-gray-800 text-base"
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
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-gray-800 mb-2">{t.servicesUpgraded}</h3>
                <p className="text-sm text-gray-700 mb-3">{t.servicesText}</p>
              </div>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium flex items-center gap-2 transition w-fit">
                {t.explore}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Umuryango Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.family}</h2>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <h3 className="font-bold text-gray-800 mb-2">{t.divorceServices}</h3>
                <p className="text-sm text-gray-600">{t.authentication}</p>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">{t.certificateSuccession}</h3>
                <p className="text-sm text-gray-600">{t.certificateCohabitation}</p>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">{t.birthServices}</h3>
                <p className="text-sm text-gray-600">{t.marriageServices}</p>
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

         {/* AI WIDGET */}
      <div className="fixed bottom-6 right-6 z-50">

        {!aiChatOpen && (
          <button
            onClick={() => setAiChatOpen(true)}
            className="flex items-center gap-3 bg-blue-600 text-white px-5 py-4 rounded-full shadow-2xl"
          >
            <RotateCcw size={20} />
            <span>{t.askAI}</span>
          </button>
        )}

        {aiChatOpen && (
          <div className="w-[430px] h-[650px] bg-white rounded-3xl shadow-2xl border flex flex-col">
            Widget Working
          </div>
        )}

      </div>

    </div>
  );
};

export default HomePage;