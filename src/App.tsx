/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import {
  Search,
  HelpCircle,
  UserPlus,
  LogIn,
  ChevronDown,
  Globe,
  Bell,
  ArrowRight,
  ArrowLeft,
  X,
  Eye,
  EyeOff,
  Twitter,
  Instagram,
  Facebook,
  Linkedin,
  Check,
  Menu,
  User,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// ─── Constants ─────────────────────────────────────────────────────────────────

const SPLASH_MS = 1400;
const IREMBO_BLUE = "#0076D4";

type Language = "English" | "Kinyarwanda" | "French";
const languages: Language[] = ["English", "Kinyarwanda", "French"];
const langCode: Record<Language, string> = {
  English: "EN",
  Kinyarwanda: "RW",
  French: "FR",
};

// ─── Translations ──────────────────────────────────────────────────────────────

type T = Record<string, string | ((count: number, query: string) => string)>;

const translations: Record<Language, T> = {
  English: {
    supportCenter: "Support Center",
    signUp: "Sign Up",
    logIn: "Log In",
    findApplications: "Find Applications",
    welcome: "Welcome",
    welcomeSubtitle: "Access 100+ government services online — fast, paperless, and from anywhere.",
    searchPlaceholder: "Search for services",
    searchBtn: "Search",
    servicesOnUpgraded: "Services on the upgraded IremboGov",
    introDescription: "Experience the upgraded IremboGov platform with new features and improved services for a better experience.",
    open: "Explore",
    backToHome: "Back to Home",
    visitPlus: "Visit IremboPlus",
    followUs: "Follow us on",
    termsOfUse: "Terms of Use",
    systemStatus: "System Status",
    footerCopyright: "© 2026 Irembo. All rights reserved.",
    upgradedYearNotice: "New! The fiscal year 2025/2026 has started. Pay for your family's mutuelle coverage",
    here: "here",
    account: "Account",
    searchResults: "Search Results",
    foundServices: (count: number, query: string) => `Found ${count} service${count !== 1 ? "s" : ""} matching "${query}"`,
    noServicesFound: "No services found",
    tryKeywords: "Try searching with different keywords",
    createAccountHeading: "Create your Irembo account",
    createAccountDescription: "Please enter your details to continue",
    usePhoneNumber: "Phone number",
    useEmail: "Email",
    emailAddress: "Email address",
    phoneNumber: "Phone number",
    countryCode: "+250",
    phonePlaceholder: "7XX XXX XXX",
    password: "Password",
    confirmPassword: "Confirm password",
    passwordHint: "At least 8 characters, 1 number, 1 capital, 1 special character (!*?/+-)",
    passwordPlaceholderCreate: "Create a password",
    passwordPlaceholderConfirm: "Confirm your password",
    passwordPlaceholderEnter: "Enter your password",
    continue: "Continue",
    termsNotice: "By registering, you accept the Terms of Use including Privacy Policy.",
    signInTitle: "Sign in with IremboAccount",
    signInSubtitle: "Please enter your details to continue to IremboAccount",
    forgotPassword: "Forgot password?",
    signInButton: "Sign In",
    noAccount: "Don't have an account?",
    alreadyHaveAccount: "Already have an account?",
    statServices: "100+",
    statServicesLabel: "Government Services",
    statUsers: "8M+",
    statUsersLabel: "Citizens Served",
    statUptime: "24/7",
    statUptimeLabel: "Always Available",
    statTime: "24hrs",
    statTimeLabel: "Average Processing",
    iremboPlus: "IremboPlus",
    iremboPlusDesc: "Need help accessing services? Find an Irembo agent near you for in-person assistance.",
    findAgent: "Find an Agent",
    popularPassport: "e-Passport Application",
    popularNatID: "National ID",
    popularBirth: "Birth Certificate",
    popularMarriage: "Marriage Certificate",
    popularDriving: "Driver's License",
    popularVisa: "Visa Application",
    allServices: "All Government Services",
    allServicesDesc: "Browse all available services or use the search above to find what you need.",
  },
  Kinyarwanda: {
    supportCenter: "Inkunga",
    signUp: "Iyandikishe",
    logIn: "Injira",
    findApplications: "Shaka Serivisi",
    welcome: "Murakaza neza",
    welcomeSubtitle: "Saba serivisi zirenze 100 z'ubutegetsi kuri interineti — byihuse, nta mpapuro, no aho uri hose.",
    searchPlaceholder: "Shaka serivisi",
    searchBtn: "Shaka",
    servicesOnUpgraded: "Serivisi kuri IremboGov yashyizweho",
    introDescription: "Gerageza urubuga rwa IremboGov ruvuguruye hamwe na serivisi nshya.",
    open: "Kureba",
    backToHome: "Subira ku rukuta",
    visitPlus: "Sura IremboPlus",
    followUs: "Dukurikire kuri",
    termsOfUse: "Amategeko yo gukoresha",
    systemStatus: "Imiterere y'Sisitemu",
    footerCopyright: "© 2026 Irembo. Uburenganzira bwose burabitswe.",
    upgradedYearNotice: "Hamaze gutangira umwaka w'ubukungu wa 2025/2026. Wishyure mutuelle y'umuryango wawe",
    here: "hano",
    account: "Konti",
    searchResults: "Ibisubizo by'ubushakashatsi",
    foundServices: (count: number, query: string) => `Habonetse serivisi ${count} zihuye na "${query}"`,
    noServicesFound: "Nta serivisi yabonetse",
    tryKeywords: "Gerageza amagambo ajyanye n'ibyo ushaka",
    createAccountHeading: "Iyandikishe kuri Irembo",
    createAccountDescription: "Injiza amakuru yawe kugirango ukomeze",
    usePhoneNumber: "Nimero ya telefone",
    useEmail: "Email",
    emailAddress: "Aderesi email",
    phoneNumber: "Nimero ya telefone",
    countryCode: "+250",
    phonePlaceholder: "7XX XXX XXX",
    password: "Ijambo ry'ibanga",
    confirmPassword: "Emeza ijambo ry'ibanga",
    passwordHint: "Byibura inyuguti 8, inomero 1, inyuguti nkuru 1, ikimenyetso kidasanzwe (!*?/+-)",
    passwordPlaceholderCreate: "Shyiramo ijambo ry'ibanga",
    passwordPlaceholderConfirm: "Emeza ijambo ry'ibanga",
    passwordPlaceholderEnter: "Injiza ijambo ry'ibanga",
    continue: "Komeza",
    termsNotice: "Umemeye Amategeko yo gukoresha hamwe na Politiki y'Ubuzima bwite.",
    signInTitle: "Injira ukoresheje IremboAccount",
    signInSubtitle: "Injiza amakuru yawe kugirango ukomeze kuri IremboAccount",
    forgotPassword: "Wibagiwe ijambo ry'ibanga?",
    signInButton: "Injira",
    noAccount: "Nta konti?",
    alreadyHaveAccount: "Ufite konti?",
    statServices: "100+",
    statServicesLabel: "Serivisi za Leta",
    statUsers: "8M+",
    statUsersLabel: "Abaturage Bakoresheje",
    statUptime: "24/7",
    statUptimeLabel: "Buri gihe Biraboneka",
    statTime: "Amasaha 24",
    statTimeLabel: "Igihe cyo Gusesengura",
    iremboPlus: "IremboPlus",
    iremboPlusDesc: "Ukeneye ubufasha? Shaka umukozi wa Irembo hafi yawe kugirango aguteye inkunga.",
    findAgent: "Shaka Umukozi",
    popularPassport: "Gusaba Pasiporo ya Elegitoroniki",
    popularNatID: "Indangamuntu",
    popularBirth: "Icyemezo cy'Ivuka",
    popularMarriage: "Icyemezo cy'Ubukwe",
    popularDriving: "Impushya yo Gutwara",
    popularVisa: "Gusaba Viza",
    allServices: "Serivisi Zose za Leta",
    allServicesDesc: "Reba serivisi zose ziboneka hepfo cyangwa ukoreshe ubushakashatsi hejuru.",
  },
  French: {
    supportCenter: "Centre d'assistance",
    signUp: "Inscription",
    logIn: "Connexion",
    findApplications: "Trouver des services",
    welcome: "Bienvenue",
    welcomeSubtitle: "Accédez à plus de 100 services gouvernementaux en ligne — rapide, sans papier, de partout.",
    searchPlaceholder: "Rechercher des services",
    searchBtn: "Rechercher",
    servicesOnUpgraded: "Services sur le nouvel IremboGov",
    introDescription: "Découvrez le nouveau portail IremboGov avec des fonctionnalités améliorées.",
    open: "Explorer",
    backToHome: "Retour à l'accueil",
    visitPlus: "Visitez IremboPlus",
    followUs: "Suivez-nous sur",
    termsOfUse: "Conditions d'utilisation",
    systemStatus: "État du système",
    footerCopyright: "© 2026 Irembo. Tous droits réservés.",
    upgradedYearNotice: "Nouvelle année fiscale 2025/2026. Payez la couverture mutuelle de votre famille",
    here: "ici",
    account: "Compte",
    searchResults: "Résultats de recherche",
    foundServices: (count: number, query: string) => `${count} service${count !== 1 ? "s" : ""} trouvés correspondant à "${query}"`,
    noServicesFound: "Aucun service trouvé",
    tryKeywords: "Essayez d'autres mots-clés",
    createAccountHeading: "Créez votre compte Irembo",
    createAccountDescription: "Veuillez saisir vos informations pour continuer",
    usePhoneNumber: "Téléphone",
    useEmail: "Email",
    emailAddress: "Adresse email",
    phoneNumber: "Numéro de téléphone",
    countryCode: "+250",
    phonePlaceholder: "7XX XXX XXX",
    password: "Mot de passe",
    confirmPassword: "Confirmer le mot de passe",
    passwordHint: "Au moins 8 caractères, 1 chiffre, 1 majuscule, 1 caractère spécial (!*?/+-)",
    passwordPlaceholderCreate: "Créez un mot de passe",
    passwordPlaceholderConfirm: "Confirmez votre mot de passe",
    passwordPlaceholderEnter: "Entrez votre mot de passe",
    continue: "Continuer",
    termsNotice: "En vous inscrivant, vous acceptez les Conditions d'utilisation et la Politique de confidentialité.",
    signInTitle: "Connectez-vous avec IremboAccount",
    signInSubtitle: "Veuillez saisir vos informations pour continuer vers IremboAccount",
    forgotPassword: "Mot de passe oublié ?",
    signInButton: "Connexion",
    noAccount: "Pas de compte ?",
    alreadyHaveAccount: "Vous avez déjà un compte ?",
    statServices: "100+",
    statServicesLabel: "Services Gouvernementaux",
    statUsers: "8M+",
    statUsersLabel: "Citoyens Servis",
    statUptime: "24/7",
    statUptimeLabel: "Toujours Disponible",
    statTime: "24h",
    statTimeLabel: "Traitement Moyen",
    iremboPlus: "IremboPlus",
    iremboPlusDesc: "Besoin d'aide ? Trouvez un agent Irembo près de chez vous pour une assistance en personne.",
    findAgent: "Trouver un Agent",
    popularPassport: "Demande de e-Passeport",
    popularNatID: "Carte Nationale d'Identité",
    popularBirth: "Acte de Naissance",
    popularMarriage: "Acte de Mariage",
    popularDriving: "Permis de Conduire",
    popularVisa: "Demande de Visa",
    allServices: "Tous les Services Gouvernementaux",
    allServicesDesc: "Parcourez tous les services disponibles ci-dessous ou utilisez la recherche ci-dessus.",
  },
};

// ─── Context ───────────────────────────────────────────────────────────────────

type LangCtx = { language: Language; setLanguage: (l: Language) => void };
const LanguageContext = React.createContext<LangCtx>({ language: "English", setLanguage: () => {} });
const useLang = () => {
  const { language } = React.useContext(LanguageContext);
  return translations[language] as Record<string, string>;
};

const aiMessages: Record<Language, {
  greeting: string;
  placeholder: string;
  send: string;
  title: string;
  subtitle: string;
  canStart: string;
  disclaimer: string;
  feedback: string;
  suggestions: string[];
  btnLabel: string;
}> = {
  English: {
    greeting: "Hello! How can I help you today?",
    placeholder: "Ask in Kinyarwanda, English, or French",
    send: "Send",
    title: "IremboAI",
    subtitle: "You can start with",
    canStart: "You can start with",
    disclaimer: "IremboAI can make mistakes. Please verify from official sources.",
    feedback: "Send us Feedback",
    btnLabel: "Ask iremboAI",
    suggestions: ["Pay a traffic fine", "Check my application status", "How to renew my visa", "How to transfer ownership of my land"],
  },
  Kinyarwanda: {
    greeting: "Muraho! Nigute nashobora kukugirira akamaro uyu munsi?",
    placeholder: "Baza mu Kinyarwanda, Icyongereza, cyangwa Igifaransa",
    send: "Ohereza",
    title: "IremboAI",
    subtitle: "Ushobora gutangira na",
    canStart: "Ushobora gutangira na",
    disclaimer: "IremboAI irashobora gukora amakosa. Nyamuneka suzuma inkomoko z'ubutegetsi.",
    feedback: "Twohereze Ibitekerezo",
    btnLabel: "Baza iremboAI",
    suggestions: ["Kwishyura ihazabu ry'imodoka", "Gusuzuma aho isoko ryanjye riri", "Kongerera Viza igihe", "Kwimurira ubutaka"],
  },
  French: {
    greeting: "Bonjour! Comment puis-je vous aider aujourd'hui?",
    placeholder: "Posez votre question en Kinyarwanda, Anglais ou Français",
    send: "Envoyer",
    title: "IremboAI",
    subtitle: "Vous pouvez commencer par",
    canStart: "Vous pouvez commencer par",
    disclaimer: "IremboAI peut faire des erreurs. Veuillez vérifier auprès des sources officielles.",
    feedback: "Envoyer vos Commentaires",
    btnLabel: "Demander à iremboAI",
    suggestions: ["Payer une amende de circulation", "Vérifier le statut de ma demande", "Comment renouveler mon visa", "Comment transférer la propriété de mon terrain"],
  },
};

const AIAssistant = () => {
  const { language } = React.useContext(LanguageContext);
  const msgs = aiMessages[language];
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: "ai" | "user"; text: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setMessages([]);
  }, [language]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg = text.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 400,
          system: `You are IremboAI, the official AI assistant for IremboGov (irembo.gov.rw), helping Rwandan citizens navigate government services. Respond in ${language}. Be concise, warm, and helpful. Only answer questions about Rwandan government services available on irembo.gov.rw.`,
          messages: [{ role: "user", content: userMsg }],
        }),
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      const reply = data.content?.[0]?.text ?? "Sorry, I could not get a response.";
      setMessages((prev) => [...prev, { role: "ai", text: reply }]);
    } catch {
      const q = userMsg.toLowerCase();
      let reply = "";
      if (language === "Kinyarwanda") {
        if (q.includes("pasiporo") || q.includes("passport")) reply = "Gusaba Pasiporo ya Elegitoroniki, jya kuri IremboGov, usabe 'e-Passport Application'. Uzasabwa guha amakuru y'indangamuntu yawe no gutanga amafoto.";
        else if (q.includes("indangamuntu") || q.includes("national id")) reply = "Gusaba Indangamuntu, jya kuri IremboGov ukande 'Identification' maze uhitemo 'Application for National ID'. Ugomba kugira imyaka 16 cyangwa irenga.";
        else if (q.includes("mutuelle") || q.includes("health")) reply = "Kwishyura Mutuelle birashoboka kuri IremboGov munsi ya 'Health'. Jya kuri 'Mutuelle payment' ubone amabwiriza.";
        else if (q.includes("viza") || q.includes("visa")) reply = "Gusaba Viza, jya kuri IremboGov, munsi ya 'Immigration And Emigration' maze uhitemo 'Visa Application'.";
        else reply = "Muraho! Nshobora kukugirira akamaro ku serivisi za leta ziri kuri IremboGov. Nyamuneka baza ikibazo cyerekeye serivisi runaka.";
      } else if (language === "French") {
        if (q.includes("passeport") || q.includes("passport")) reply = "Pour demander un e-Passeport sur IremboGov, allez dans 'Immigration et Émigration' et sélectionnez 'Demande de e-Passeport'. Vous aurez besoin de votre pièce d'identité et de photos.";
        else if (q.includes("visa")) reply = "Pour une demande de visa, accédez à IremboGov, section 'Immigration et Émigration', puis cliquez sur 'Demande de visa'.";
        else if (q.includes("mutuelle") || q.includes("santé")) reply = "Le paiement de la Mutuelle est disponible sur IremboGov dans la section 'Santé'. Cliquez sur 'Paiement Mutuelle' pour commencer.";
        else reply = "Bonjour! Je peux vous aider avec les services gouvernementaux disponibles sur IremboGov. Posez votre question sur un service spécifique.";
      } else {
        if (q.includes("passport")) reply = "To apply for an e-Passport on IremboGov, go to 'Immigration And Emigration' and select 'e-Passport Application'. You'll need your National ID and passport photos.";
        else if (q.includes("national id") || q.includes("indangamuntu")) reply = "To apply for a National ID, visit IremboGov and go to 'Identification' → 'Application for National ID'. You must be 16 years or older.";
        else if (q.includes("mutuelle") || q.includes("health insurance")) reply = "Mutuelle payment is available on IremboGov under the 'Health' section. Click 'Mutuelle payment' to proceed with your family coverage.";
        else if (q.includes("visa")) reply = "For visa applications, go to IremboGov → 'Immigration And Emigration' → 'Visa Application'. Fill in your travel details and submit the required documents.";
        else if (q.includes("birth certificate")) reply = "To get a Birth Certificate, go to IremboGov → 'Family' → 'Birth Services'. You can apply online and collect from your local office.";
        else if (q.includes("driving") || q.includes("license")) reply = "For a Driver's License, visit IremboGov → 'Police' → 'Driving test registration'. You must first register and pass the driving test.";
        else if (q.includes("land") || q.includes("ubutaka")) reply = "For land services like transfers or subdivisions, go to IremboGov → 'Land' and choose the appropriate service.";
        else if (q.includes("hello") || q.includes("hi") || q.includes("muraho") || q.includes("bonjour")) reply = "Hello! How can I help you with IremboGov services today? You can ask me about passports, National ID, Mutuelle, visas, birth certificates, and more.";
        else reply = "I can help you with government services on IremboGov such as passports, National ID, birth certificates, land services, visas, Mutuelle payments, and more. What would you like to know?";
      }
      setMessages((prev) => [...prev, { role: "ai", text: reply }]);
    } finally {
      setLoading(false);
    }
  };

  const hasMessages = messages.length > 0;

  return (
    <>
      <div className="fixed bottom-6 left-6 z-[100] group/ai">
        <style>{`
          @keyframes borderSpin {
            0%   { background-position: 0% 50%; }
            100% { background-position: 200% 50%; }
          }
          .ai-border-ring {
            background: linear-gradient(90deg,
              rgba(255,0,128,0.55),
              rgba(255,140,0,0.55),
              rgba(255,225,0,0.55),
              rgba(0,207,44,0.55),
              rgba(0,180,255,0.55),
              rgba(123,47,247,0.55),
              rgba(255,0,128,0.55)
            );
            background-size: 200% 100%;
            animation: borderSpin 2s linear infinite;
            padding: 3px;
            border-radius: 9999px;
            display: inline-flex;
          }
          .ai-btn {
            align-items: center;
            background-image: linear-gradient(101deg, rgb(0, 153, 232), rgb(0, 99, 207));
            border: none;
            border-radius: 9999px;
            box-shadow: none;
            color: white;
            cursor: pointer;
            display: flex;
            font-size: 16px;
            font-weight: bold;
            height: 52px;
            justify-content: center;
            padding: 8px;
            position: relative;
            transform-origin: left center;
            transition: width 500ms cubic-bezier(0.4, 0, 0.2, 1);
            white-space: nowrap;
            width: 52px;
            overflow: hidden;
          }
          .ai-btn:hover {
            width: 220px;
          }
          .ai-btn-label {
            display: flex;
            align-items: center;
            transition: opacity 500ms cubic-bezier(0.4, 0, 0.2, 1);
            opacity: 0;
          }
          .ai-btn:hover .ai-btn-label {
            opacity: 1;
          }
          .ai-btn-icon-collapsed {
            fill: white;
            width: 24px;
            height: 24px;
            position: absolute;
            transition: opacity 500ms cubic-bezier(0.4, 0, 0.2, 1);
            opacity: 1;
          }
          .ai-btn:hover .ai-btn-icon-collapsed {
            opacity: 0;
          }
        `}</style>

        <div className="ai-border-ring">
          <button className="ai-btn" onClick={() => setOpen((o) => !o)} aria-label="Ask IremboAI">
            <div className="ai-btn-label">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 114.46 109.89" style={{fill:"white",width:"24px",height:"24px",marginRight:"8px"}}>
                <g><g>
                  <path d="M99.58,30.13c-5.9-7.77-13.98-13.3-23.36-15.99l-.35-.1h-.36c-.1,0-.25-.02-.42-.03-.26-.03-.58-.06-.93-.06-3.33,0-6.32,2.25-7.26,5.47v.04c-1.11,3.97,1.16,8.05,5.14,9.28l.06.02c12.64,3.58,21.47,15.27,21.47,28.44,0,16.28-13.24,29.52-29.52,29.52-7.94,0-15.39-3.12-20.99-8.8-1.42-1.42-3.32-2.2-5.34-2.2-2.02,0-3.9.77-5.32,2.18-1.46,1.41-2.27,3.29-2.27,5.32,0,2.02.8,3.91,2.26,5.31,8.42,8.5,19.66,13.19,31.66,13.19,24.59,0,44.6-20.01,44.6-44.6,0-9.82-3.14-19.15-9.08-26.98Z"/>
                  <path d="M39.45,41.1c4.03-6.12,10.07-10.53,17-12.43,1.92-.53,3.54-1.77,4.55-3.49,1.03-1.75,1.3-3.79.77-5.73l-.03-.1c-1.05-3.28-4-5.49-7.33-5.49-.58,0-1.19.08-1.89.26h-.05c-10.57,2.87-19.67,9.52-25.64,18.75-1.12,1.67-1.5,3.68-1.07,5.67.42,1.94,1.56,3.62,3.23,4.75,1.2.8,2.67,1.25,4.14,1.25,2.56,0,4.98-1.32,6.32-3.44Z"/>
                </g>
                  <path d="M19.55,61.49c-.6-7.21-5.8-11.59-11.61-11.61,8.13-1.63,10.06-2.75,11.61-11.61.83,8.14,3.83,11.23,11.61,11.61-8.07.75-11.25,5.08-11.61,11.61Z"/>
                  <path d="M25.59,24.01c-.41-4.92-3.95-7.9-7.91-7.91,5.54-1.11,6.86-1.88,7.91-7.91.57,5.55,2.61,7.65,7.91,7.91-5.5.51-7.67,3.46-7.91,7.91Z"/>
                  <path d="M12,35.4c-.32-3.86-3.1-6.19-6.2-6.2,4.35-.87,5.38-1.47,6.2-6.2.44,4.35,2.05,6,6.2,6.2-4.31.4-6.01,2.71-6.2,6.2Z"/>
                </g>
                <g>
                  <path d="M57.67,67.15c.7.53,1.47.84,1.79,1.4.85,1.47,2.22,1.61,3.63,1.72,2.49.19,4.91.14,6.33-2.48.11-.2.57-.45.67-.38.24.16.41.47.53.76.46,1.15-1.37,2.78-2.46,3.22-2.8,1.12-5.62.94-8.39-.11-1.63-.62-2.61-2.41-2.09-4.12Z"/>
                  <path d="M76.87,57.9c-2.03-1.79-4.15-.96-6.3-.22-.22.08-.6-.3-.91-.46.16-.27.25-.62.48-.79,2.73-2.05,4.57-2.06,7.19-.04.26.2.46.58.49.9.01.14-.48.32-.94.61Z"/>
                  <path d="M50.34,57.09c2.05-2.59,5.57-2.87,7.69-.68.19.2.35.71.24.86-.19.25-.63.49-.92.44-.56-.09-1.16-.28-1.62-.62-1.09-.81-2.05-.63-3.04.15-.76.6-1.54.8-2.34-.15Z"/>
                </g>
              </svg>
              <span style={{display:"flex",alignItems:"center",gap:"2px",fontSize:"15px",fontWeight:"bold"}}>
                {msgs.btnLabel.split("irembo")[0]}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 177 31" height="11" style={{display:"inline",verticalAlign:"middle"}}>
                  <g fill="#FFF" fillRule="evenodd">
                    <path d="M109.105 13.61a10.688 10.688 0 0 0-5.605-3.79l-.082-.022h-.087c-.023 0-.058-.006-.098-.006a1.823 1.823 0 0 0-1.967 1.284v.006c-.261.94.278 1.91 1.236 2.202l.017.005c3.035.849 5.153 3.618 5.158 6.743 0 3.859-3.174 7-7.079 7a7.059 7.059 0 0 1-5.036-2.086 1.805 1.805 0 0 0-1.282-.522 1.82 1.82 0 0 0-1.277.516c-.348.332-.545.78-.545 1.261 0 .482.191.929.54 1.262 2.019 2.018 4.717 3.124 7.6 3.124 5.901 0 10.7-4.747 10.7-10.578a10.49 10.49 0 0 0-2.193-6.399zM94.674 16.22a7.142 7.142 0 0 1 4.08-2.948 1.83 1.83 0 0 0 1.09-.825c.25-.419.313-.9.186-1.36l-.006-.022c-.255-.78-.957-1.302-1.758-1.302-.14 0-.284.018-.453.063l-.011.006a10.606 10.606 0 0 0-6.15 4.444c-.268.395-.36.871-.256 1.347.099.459.377.86.777 1.13.29.189.644.292.993.292.609-.012 1.19-.321 1.508-.826zM81.311 9.23h-4.393c-.988 0-1.792.788-1.792 1.757 0 .968.804 1.757 1.792 1.757h4.393c1.608 0 2.924 1.272 2.924 2.843v8.025c0 1.565-1.31 2.844-2.918 2.844h-4.41c-1.609 0-2.924-1.273-2.924-2.844l-.005-21.86v-.018A1.788 1.788 0 0 0 72.186 0c-.988 0-1.792.788-1.792 1.757l.006 21.86c0 3.503 2.917 6.353 6.506 6.353h4.411c3.584 0 6.501-2.855 6.501-6.358v-8.025c0-3.508-2.923-6.357-6.507-6.357zM60.609 9.06a6.246 6.246 0 0 0-4.511 1.899 6.246 6.246 0 0 0-4.511-1.898c-3.466 0-6.284 2.804-6.284 6.25l.006 12.89a1.773 1.773 0 0 0 3.545 0l-.006-12.89a2.741 2.741 0 0 1 5.483-.006l.005 12.891a1.773 1.773 0 0 0 3.545 0l-.005-12.891a2.741 2.741 0 0 1 5.482-.006l.006 12.891a1.773 1.773 0 0 0 3.545 0l-.006-12.89c-.005-3.44-2.829-6.24-6.294-6.24zM34.97 9.06H30.86c-3.564 0-6.465 2.874-6.465 6.4v8.116c0 3.526 2.901 6.394 6.47 6.394h4.112c.983 0 1.782-.794 1.782-1.769 0-.975-.8-1.768-1.782-1.768h-4.112c-1.599 0-2.906-1.281-2.906-2.862v-8.117c0-1.576 1.302-2.862 2.9-2.862h4.113c1.427 0 2.587 1.15 2.587 2.562a2.577 2.577 0 0 1-2.582 2.567H30.78c-.983 0-1.782.794-1.782 1.769 0 .975.8 1.768 1.782 1.768h4.197c3.393 0 6.145-2.738 6.145-6.104 0-3.367-2.758-6.093-6.15-6.093zM20.493 9.06h-3.887v.057c-2.675.3-4.758 2.513-4.758 5.196l.006 13.89c0 .974.813 1.767 1.81 1.767.998 0 1.81-.793 1.81-1.766l-.005-13.89c0-.946.789-1.716 1.758-1.721h3.266c.998 0 1.81-.793 1.81-1.766 0-.98-.812-1.772-1.81-1.766z"/>
                    <path d="M6.07 25.401c-1.524-1.526-2.398-3.612-2.398-5.714l-.006-8.656v-.016c-.035-.962-.851-1.745-1.83-1.745-.996 0-1.807.783-1.807 1.745l.006 8.655c0 3.053 1.216 5.938 3.417 8.13l1.564 1.549a1.872 1.872 0 0 0 2.542.061l.012-.011c.353-.324.556-.777.561-1.247a1.62 1.62 0 0 0-.503-1.208L6.07 25.401zM1.987 5.915c1.077 0 1.957-.85 1.957-1.89s-.88-1.89-1.957-1.89c-1.078 0-1.958.85-1.958 1.89s.88 1.89 1.958 1.89z"/>
                  </g>
                </svg>
                <span style={{fontWeight:900}}>AI</span>
              </span>
            </div>
            <svg className="ai-btn-icon-collapsed" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 114.46 109.89">
              <g><g>
                <path d="M99.58,30.13c-5.9-7.77-13.98-13.3-23.36-15.99l-.35-.1h-.36c-.1,0-.25-.02-.42-.03-.26-.03-.58-.06-.93-.06-3.33,0-6.32,2.25-7.26,5.47v.04c-1.11,3.97,1.16,8.05,5.14,9.28l.06.02c12.64,3.58,21.47,15.27,21.47,28.44,0,16.28-13.24,29.52-29.52,29.52-7.94,0-15.39-3.12-20.99-8.8-1.42-1.42-3.32-2.2-5.34-2.2-2.02,0-3.9.77-5.32,2.18-1.46,1.41-2.27,3.29-2.27,5.32,0,2.02.8,3.91,2.26,5.31,8.42,8.5,19.66,13.19,31.66,13.19,24.59,0,44.6-20.01,44.6-44.6,0-9.82-3.14-19.15-9.08-26.98Z"/>
                <path d="M39.45,41.1c4.03-6.12,10.07-10.53,17-12.43,1.92-.53,3.54-1.77,4.55-3.49,1.03-1.75,1.3-3.79.77-5.73l-.03-.1c-1.05-3.28-4-5.49-7.33-5.49-.58,0-1.19.08-1.89.26h-.05c-10.57,2.87-19.67,9.52-25.64,18.75-1.12,1.67-1.5,3.68-1.07,5.67.42,1.94,1.56,3.62,3.23,4.75,1.2.8,2.67,1.25,4.14,1.25,2.56,0,4.98-1.32,6.32-3.44Z"/>
              </g>
                <path d="M19.55,61.49c-.6-7.21-5.8-11.59-11.61-11.61,8.13-1.63,10.06-2.75,11.61-11.61.83,8.14,3.83,11.23,11.61,11.61-8.07.75-11.25,5.08-11.61,11.61Z"/>
                <path d="M25.59,24.01c-.41-4.92-3.95-7.9-7.91-7.91,5.54-1.11,6.86-1.88,7.91-7.91.57,5.55,2.61,7.65,7.91,7.91-5.5.51-7.67,3.46-7.91,7.91Z"/>
                <path d="M12,35.4c-.32-3.86-3.1-6.19-6.2-6.2,4.35-.87,5.38-1.47,6.2-6.2.44,4.35,2.05,6,6.2,6.2-4.31.4-6.01,2.71-6.2,6.2Z"/>
              </g>
              <g>
                <path d="M57.67,67.15c.7.53,1.47.84,1.79,1.4.85,1.47,2.22,1.61,3.63,1.72,2.49.19,4.91.14,6.33-2.48.11-.2.57-.45.67-.38.24.16.41.47.53.76.46,1.15-1.37,2.78-2.46,3.22-2.8,1.12-5.62.94-8.39-.11-1.63-.62-2.61-2.41-2.09-4.12Z"/>
                <path d="M76.87,57.9c-2.03-1.79-4.15-.96-6.3-.22-.22.08-.6-.3-.91-.46.16-.27.25-.62.48-.79,2.73-2.05,4.57-2.06,7.19-.04.26.2.46.58.49.9.01.14-.48.32-.94.61Z"/>
                <path d="M50.34,57.09c2.05-2.59,5.57-2.87,7.69-.68.19.2.35.71.24.86-.19.25-.63.49-.92.44-.56-.09-1.16-.28-1.62-.62-1.09-.81-2.05-.63-3.04.15-.76.6-1.54.8-2.34-.15Z"/>
              </g>
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[98] bg-black/20"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: -340, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -340, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 z-[99] w-80 sm:w-[340px] bg-white flex flex-col shadow-2xl"
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute top-3 right-3 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors z-10"
              >
                <X size={18} />
              </button>

              <div className="flex-1 overflow-y-auto px-5 py-6">
                {!hasMessages ? (
                  <>
                    <div className="flex items-center gap-2 mb-5">
                      <span className="text-2xl">👋</span>
                      <h2 className="text-base font-bold text-slate-900">{msgs.greeting}</h2>
                    </div>
                    <p className="text-sm text-slate-500 mb-3">{msgs.canStart}</p>
                    <div className="flex flex-col gap-2">
                      {msgs.suggestions.map((s) => (
                        <button
                          key={s}
                          onClick={() => send(s)}
                          className="text-left text-sm text-slate-700 border border-slate-200 bg-white hover:bg-slate-50 rounded-full px-4 py-2.5 transition-colors shadow-sm"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    <p className="text-sm text-slate-400 mt-5 italic">Not sure where to start? Just ask...</p>
                  </>
                ) : (
                  <div className="space-y-4">
                    {messages.map((msg, i) => (
                      <div key={i} className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
                        {msg.role === "ai" && (
                          <div className="mb-1 ml-1">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 114.46 109.89" style={{width:"20px",height:"20px",fill:"#0076D4"}}>
                              <g><g>
                                <path d="M99.58,30.13c-5.9-7.77-13.98-13.3-23.36-15.99l-.35-.1h-.36c-.1,0-.25-.02-.42-.03-.26-.03-.58-.06-.93-.06-3.33,0-6.32,2.25-7.26,5.47v.04c-1.11,3.97,1.16,8.05,5.14,9.28l.06.02c12.64,3.58,21.47,15.27,21.47,28.44,0,16.28-13.24,29.52-29.52,29.52-7.94,0-15.39-3.12-20.99-8.8-1.42-1.42-3.32-2.2-5.34-2.2-2.02,0-3.9.77-5.32,2.18-1.46,1.41-2.27,3.29-2.27,5.32,0,2.02.8,3.91,2.26,5.31,8.42,8.5,19.66,13.19,31.66,13.19,24.59,0,44.6-20.01,44.6-44.6,0-9.82-3.14-19.15-9.08-26.98Z"/>
                                <path d="M39.45,41.1c4.03-6.12,10.07-10.53,17-12.43,1.92-.53,3.54-1.77,4.55-3.49,1.03-1.75,1.3-3.79.77-5.73l-.03-.1c-1.05-3.28-4-5.49-7.33-5.49-.58,0-1.19.08-1.89.26h-.05c-10.57,2.87-19.67,9.52-25.64,18.75-1.12,1.67-1.5,3.68-1.07,5.67.42,1.94,1.56,3.62,3.23,4.75,1.2.8,2.67,1.25,4.14,1.25,2.56,0,4.98-1.32,6.32-3.44Z"/>
                              </g>
                                <path d="M19.55,61.49c-.6-7.21-5.8-11.59-11.61-11.61,8.13-1.63,10.06-2.75,11.61-11.61.83,8.14,3.83,11.23,11.61,11.61-8.07.75-11.25,5.08-11.61,11.61Z"/>
                                <path d="M25.59,24.01c-.41-4.92-3.95-7.9-7.91-7.91,5.54-1.11,6.86-1.88,7.91-7.91.57,5.55,2.61,7.65,7.91,7.91-5.5.51-7.67,3.46-7.91,7.91Z"/>
                                <path d="M12,35.4c-.32-3.86-3.1-6.19-6.2-6.2,4.35-.87,5.38-1.47,6.2-6.2.44,4.35,2.05,6,6.2,6.2-4.31.4-6.01,2.71-6.2,6.2Z"/>
                              </g>
                              <g>
                                <path d="M57.67,67.15c.7.53,1.47.84,1.79,1.4.85,1.47,2.22,1.61,3.63,1.72,2.49.19,4.91.14,6.33-2.48.11-.2.57-.45.67-.38.24.16.41.47.53.76.46,1.15-1.37,2.78-2.46,3.22-2.8,1.12-5.62.94-8.39-.11-1.63-.62-2.61-2.41-2.09-4.12Z"/>
                                <path d="M76.87,57.9c-2.03-1.79-4.15-.96-6.3-.22-.22.08-.6-.3-.91-.46.16-.27.25-.62.48-.79,2.73-2.05,4.57-2.06,7.19-.04.26.2.46.58.49.9.01.14-.48.32-.94.61Z"/>
                                <path d="M50.34,57.09c2.05-2.59,5.57-2.87,7.69-.68.19.2.35.71.24.86-.19.25-.63.49-.92.44-.56-.09-1.16-.28-1.62-.62-1.09-.81-2.05-.63-3.04.15-.76.6-1.54.8-2.34-.15Z"/>
                              </g>
                            </svg>
                          </div>
                        )}
                        <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-slate-100 text-slate-800 rounded-tr-sm"
                            : "border border-slate-200 bg-white text-slate-800 rounded-tl-sm shadow-sm"
                        }`}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                    {loading && (
                      <div className="flex justify-start">
                        <div className="bg-slate-100 rounded-2xl rounded-bl-sm px-4 py-3">
                          <div className="flex gap-1 items-center h-4">
                            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay:"0ms"}}/>
                            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay:"150ms"}}/>
                            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay:"300ms"}}/>
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={bottomRef} />
                  </div>
                )}
              </div>

              <div className="border-t border-slate-200 px-4 pt-3 pb-2">
                <div className="relative bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden focus-within:border-[#0076D4] focus-within:ring-2 focus-within:ring-[#0076D4]/10 transition">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
                    placeholder={msgs.placeholder}
                    rows={3}
                    className="w-full bg-transparent px-4 pt-3 pb-10 text-sm text-slate-900 placeholder-slate-400 resize-none outline-none"
                  />
                  <button
                    onClick={() => send(input)}
                    disabled={loading || !input.trim()}
                    className="absolute bottom-3 right-3 w-8 h-8 bg-[#0076D4] disabled:opacity-30 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13"/>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                  </button>
                </div>
              </div>

              <div className="px-4 py-3 text-center border-t border-slate-100">
                <p className="text-xs text-slate-400 mb-2">{msgs.disclaimer}</p>
                <button className="text-xs font-semibold text-[#0076D4] border border-[#0076D4]/30 rounded-full px-4 py-1.5 hover:bg-blue-50 transition-colors">
                  {msgs.feedback}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

// ─── Service Data ──────────────────────────────────────────────────────────────

type ServiceSection = { title: string; columns: string[][] };

const SERVICE_SECTIONS: ServiceSection[] = [
  {
    title: "Family",
    columns: [
      ["Divorce Services", "Authentication for an orphan's status", "Certificate of Needy Survivor of the Genocide Perpetrated against the Tutsi in 1994", "Guardianship Record", "Gender and Family Promotion MoUs", "Recommendation Letter for Persons with Disabilities", "Request for an identification number for a survivor of the 1994 Genocide against the Tutsi in need"],
      ["Certificate of Succession", "Certificate of Cohabitation", "Certificate for Widow/Widower", "Certificate of Residence", "Certificate of Being Single"],
      ["Birth Services", "Marriage Services", "Death Services", "Adoption Record", "Record of Recognition"],
    ],
  },
  {
    title: "Immigration And Emigration",
    columns: [
      ["Recovery of Rwandan Nationality", "Rwandan Nationality by Acquisition", "Authorization to access Refugee Camp", "Refugee Travel Document Application", "Relocation to or from Refugee Camps", "Issuance of an emergency travel document"],
      ["Penalty Payments", "DPA payment", "CEPGL Services", "Rwandan Nationality", "Permit and Visa Transfer", "Rwandan Nationality by Origin"],
      ["e-Passport Application", "Laissez-passer", "Visa Application", "Permits", "Resident ID card", "Foreigner Travel Document"],
    ],
  },
  {
    title: "Identification",
    columns: [
      ["Application for National ID", "National ID Replacement", "Single Digital ID pre-enrollment for dependents", "Certificate of Full Identity"],
      ["Change of name", "Application for National ID Correction", "Certificate of Nationality"],
      ["Certificate of Being Alive", "Certificate for Replacement of National Identity Card", "Single Digital ID Adult self pre-enrollment"],
    ],
  },
  {
    title: "Land",
    columns: [
      ["Land boundary update and land area correction", "Building subdivision and registration", "Spouse addition/removal in land registry", "Correction of land register data"],
      ["Unregistered land registration", "Notary seal on loan agreement", "Land transfer"],
      ["Land merger", "Land subdivision", "Title change and registration"],
    ],
  },
  {
    title: "Police",
    columns: [
      ["Copy of driver's license", "Penalty payment", "Replacement / conversion of permanent driver's license", "Correction of driver's license"],
      ["Issuance of passed driving license", "Driving test scores", "Driving test registration"],
      ["Extension of driver's license validity", "Driving license upgrade", "Driving school approval"],
    ],
  },
  {
    title: "Technical Vehicle Inspection",
    columns: [
      ["Copy of technical inspection certificate", "Initial technical vehicle inspection schedule", "First emissions inspection schedule"],
      ["Inspection fee deposit", "Second emissions inspection schedule", "Second technical inspection schedule"],
      ["Inspection certificate status", "Technical vehicle approval", "Inspection appointment changes"],
    ],
  },
  {
    title: "Notary And Gazette",
    columns: [["Notary services", "Publication in the Official Gazette", "Purchase of the Official Gazette"]],
  },
  {
    title: "Health",
    columns: [["Laboratory tests", "Authorization to start a clinic", "Yellow Fever vaccination", "Mutuelle payment"]],
  },
  {
    title: "Education",
    columns: [
      ["NGO and MINEDUC support letter", "Early childhood center", "University diploma equivalence certificate"],
      ["Primary and secondary school diploma equivalence", "International cooperation agreements for education"],
      ["Used digital equipment import request", "TVET qualification recognition"],
    ],
  },
  {
    title: "Prosecutor And Investigation Certificates",
    columns: [
      ["Lost and stolen property declaration", "INTERPOL-KIGALI vehicle inspection", "Fingerprint certificate"],
      ["Body repatriation certificate", "Good conduct certificate"],
      ["Court verdict status certificate", "Crime investigation certificate"],
    ],
  },
  {
    title: "Media And Social Welfare",
    columns: [["National Flag payment and registration", "Foreign media authorization", "Photo and video filming authorization", "Movement during umuganda permit"]],
  },
  {
    title: "Museums And Heritage",
    columns: [["Museum activities", "Book a visit", "Genocide memorial visits", "Heroes' memorial center visit"]],
  },
  {
    title: "Infrastructure And Environment",
    columns: [
      ["People guiding sign permit", "Forest product transport permit", "Forest seeds and seedlings", "Forest export permit"],
      ["Forest harvesting permit", "Laboratory and field analysis requests", "Meteorology services"],
      ["Environmental compliance checks", "Construction site environmental permit"],
    ],
  },
  {
    title: "Justice",
    columns: [["Gacaca court judgment copy request", "Court case follow-up", "Legal documentation support"]],
  },
  {
    title: "Postal Services",
    columns: [["ePoBox address registration", "ePoBox address renewal", "Change ePoBox post office branch"]],
  },
  {
    title: "Infrastructure Services",
    columns: [["Water request", "Water refund request", "Additional meter request"]],
  },
  {
    title: "Domain Services",
    columns: [["RW domain registration", "Domain renewal", "DNS record update"]],
  },
  {
    title: "Building Permit Services",
    columns: [
      ["Building modification without structural change", "Fence construction", "Temporary building permit"],
      ["Permit renewal", "Project changes", "Change of building use"],
      ["Demolition permit", "Building inspection request", "New building permit"],
    ],
  },
  {
    title: "Governance",
    columns: [["District or City support letter for faith-based groups", "Branch establishment (churches/mosques)", "MBAZA"]],
  },
  {
    title: "Agriculture",
    columns: [
      ["Export of fresh products", "Tea export origin certificate", "Tea export permit"],
      ["Coffee export permit", "Exhibition space request", "Meat transportation carrier registration"],
      ["Plant breeder's right fees", "State land industrial parks"],
    ],
  },
  {
    title: "Trade And Industry",
    columns: [
      ["Product registration", "Request for Change of Electricity Tariffs", "VAT Exemption"],
      ["Business operator license", "Merger notification", "Premise registration"],
      ["Trade fair stand request", "Vehicle registration for meat transport", "Innovations on crop rights"],
    ],
  },
  { title: "Books And Libraries", columns: [["ISBN issuance"]] },
  {
    title: "Sport",
    columns: [
      ["Student Athletes Sports Authorization", "Travel Clearance"],
      ["Recommendation Letter for National ID Card Inquiry at NIDA", "Recommendation Letter for Service Passport Application"],
      ["Authorization to Host a Sport Event", "Infrastructure Development Technical Support"],
    ],
  },
  {
    title: "Research And Statistics",
    columns: [["Survey Visa Permit", "Survey visa approval extension", "Survey publish report"]],
  },
  {
    title: "Foreign Affairs Consular Services",
    columns: [
      ["Legalization of documents from abroad to be used in Rwanda", "Tax exemption for personal belongings for Rwandans returning permanently from abroad", "Facilitation of issuance of plate numbers"],
      ["Legalization of public documents for use abroad / Apostille", "Recommendation letters to Rwandans living abroad for land-related services", "Recommendation letter for Diplomatic and Service E-Passport"],
      ["Note-Verbales to Rwandan officials travelling on official missions", "Recommendation letter for Visa or Permit"],
    ],
  },
  {
    title: "Agriculture And Livestock",
    columns: [
      ["Vaccines purchase", "Forage seed purchase", "Cattle semen purchase", "Livestock movement"],
      ["VAT exemption request", "NGO support letter for agriculture"],
      ["Feed and veterinary support"],
    ],
  },
  { title: "Fireworks", columns: [["Fireworks burst permit", "Import fireworks permit", "Import explosives permit"]] },
  { title: "Conference Registration", columns: [["NCST conference registration"]] },
];

const QUICK_KEYS = ["popularPassport", "popularNatID", "popularBirth", "popularMarriage", "popularDriving", "popularVisa"] as const;

// ─── Logo SVG ──────────────────────────────────────────────────────────────────

const IremboLogo = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 177 31" role="img" aria-label="IremboGov">
    <g fill={IREMBO_BLUE} fillRule="evenodd">
      <path d="M109.105 13.61a10.688 10.688 0 0 0-5.605-3.79l-.082-.022h-.087c-.023 0-.058-.006-.098-.006a1.823 1.823 0 0 0-1.967 1.284v.006c-.261.94.278 1.91 1.236 2.202l.017.005c3.035.849 5.153 3.618 5.158 6.743 0 3.859-3.174 7-7.079 7a7.059 7.059 0 0 1-5.036-2.086 1.805 1.805 0 0 0-1.282-.522 1.82 1.82 0 0 0-1.277.516c-.348.332-.545.78-.545 1.261 0 .482.191.929.54 1.262 2.019 2.018 4.717 3.124 7.6 3.124 5.901 0 10.7-4.747 10.7-10.578a10.49 10.49 0 0 0-2.193-6.399zM94.674 16.22a7.142 7.142 0 0 1 4.08-2.948 1.83 1.83 0 0 0 1.09-.825c.25-.419.313-.9.186-1.36l-.006-.022c-.255-.78-.957-1.302-1.758-1.302-.14 0-.284.018-.453.063l-.011.006a10.606 10.606 0 0 0-6.15 4.444c-.268.395-.36.871-.256 1.347.099.459.377.86.777 1.13.29.189.644.292.993.292.609-.012 1.19-.321 1.508-.826zM81.311 9.23h-4.393c-.988 0-1.792.788-1.792 1.757 0 .968.804 1.757 1.792 1.757h4.393c1.608 0 2.924 1.272 2.924 2.843v8.025c0 1.565-1.31 2.844-2.918 2.844h-4.41c-1.609 0-2.924-1.273-2.924-2.844l-.005-21.86v-.018A1.788 1.788 0 0 0 72.186 0c-.988 0-1.792.788-1.792 1.757l.006 21.86c0 3.503 2.917 6.353 6.506 6.353h4.411c3.584 0 6.501-2.855 6.501-6.358v-8.025c0-3.508-2.923-6.357-6.507-6.357zM60.609 9.06a6.246 6.246 0 0 0-4.511 1.899 6.246 6.246 0 0 0-4.511-1.898c-3.466 0-6.284 2.804-6.284 6.25l.006 12.89a1.773 1.773 0 0 0 3.545 0l-.006-12.89a2.741 2.741 0 0 1 5.483-.006l.005 12.891a1.773 1.773 0 0 0 3.545 0l-.005-12.891a2.741 2.741 0 0 1 5.482-.006l.006 12.891a1.773 1.773 0 0 0 3.545 0l-.006-12.89c-.005-3.44-2.829-6.24-6.294-6.24zM34.97 9.06H30.86c-3.564 0-6.465 2.874-6.465 6.4v8.116c0 3.526 2.901 6.394 6.47 6.394h4.112c.983 0 1.782-.794 1.782-1.769 0-.975-.8-1.768-1.782-1.768h-4.112c-1.599 0-2.906-1.281-2.906-2.862v-8.117c0-1.576 1.302-2.862 2.9-2.862h4.113c1.427 0 2.587 1.15 2.587 2.562a2.577 2.577 0 0 1-2.582 2.567H30.78c-.983 0-1.782.794-1.782 1.769 0 .975.8 1.768 1.782 1.768h4.197c3.393 0 6.145-2.738 6.145-6.104 0-3.367-2.758-6.093-6.15-6.093zM20.493 9.06h-3.887v.057c-2.675.3-4.758 2.513-4.758 5.196l.006 13.89c0 .974.813 1.767 1.81 1.767.998 0 1.81-.793 1.81-1.766l-.005-13.89c0-.946.789-1.716 1.758-1.721h3.266c.998 0 1.81-.793 1.81-1.766 0-.98-.812-1.772-1.81-1.766z" />
      <g>
        <path d="M6.07 25.401c-1.524-1.526-2.398-3.612-2.398-5.714l-.006-8.656v-.016c-.035-.962-.851-1.745-1.83-1.745-.996 0-1.807.783-1.807 1.745l.006 8.655c0 3.053 1.216 5.938 3.417 8.13l1.564 1.549a1.872 1.872 0 0 0 2.542.061l.012-.011c.353-.324.556-.777.561-1.247a1.62 1.62 0 0 0-.503-1.208L6.07 25.401zM1.987 5.915c1.077 0 1.957-.85 1.957-1.89s-.88-1.89-1.957-1.89c-1.078 0-1.958.85-1.958 1.89s.88 1.89 1.958 1.89z" />
      </g>
      <path fillRule="nonzero" d="M129.183 18.923h9.967v11.744h-1.045v-5.402c-1.29 3.206-4.426 5.541-8.852 5.541-6.203 0-10.524-4.426-10.524-11.953 0-7.283 4.39-12.023 10.873-12.023 5.784 0 8.92 3.38 9.409 7.946h-1.255c-.453-3.834-3.101-6.796-8.154-6.796-5.716 0-9.584 4.252-9.584 10.873 0 6.865 3.834 10.803 9.2 10.803 5.262 0 8.782-3.659 8.817-7.84v-1.743h-8.852v-1.15zm22.13-5.262c4.704 0 7.84 3.415 7.84 8.572 0 5.123-3.136 8.608-7.84 8.608-4.705 0-7.877-3.415-7.877-8.503 0-5.193 3.172-8.677 7.876-8.677zm0 1.15c-3.939 0-6.622 2.997-6.622 7.457s2.683 7.458 6.621 7.458c3.938 0 6.586-2.997 6.586-7.458 0-4.46-2.648-7.457-6.586-7.457zm23.835-.976h1.29l-6.656 16.832h-1.568l-6.691-16.832h1.394l5.854 14.95c.105.209.174.418.244.662h.07c.035-.244.104-.453.174-.662l5.89-14.95z" />
    </g>
  </svg>
);

// ─── Splash / Loaders ──────────────────────────────────────────────────────────

const SplashScreen = () => (
  <motion.div
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="fixed inset-0 z-[200] flex h-screen items-center justify-center bg-white"
  >
    <div className="flex flex-col items-center gap-6">
      <IremboLogo className="h-10 w-auto" />
      <div className="h-1 w-32 rounded-full bg-slate-100 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: IREMBO_BLUE }}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </div>
    </div>
  </motion.div>
);

const AuthLoadingScreen = () => (
  <div className="min-h-screen bg-white flex items-center justify-center">
    <div className="text-center">
      <p className="text-2xl font-semibold tracking-tight text-slate-900">
        <span>irembo</span><span className="font-normal text-slate-400">Account</span>
      </p>
      <div className="mt-4 mx-auto h-5 w-5 rounded-full border-2 border-slate-200 border-t-slate-900 animate-spin" />
    </div>
  </div>
);

const LogoLoader = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-5">
    <img src="/irembo-gov.svg" alt="IremboGov" className="h-8" />
    <div className="h-1 w-24 rounded-full bg-slate-100 overflow-hidden">
      <motion.div
        className="h-full rounded-full"
        style={{ background: IREMBO_BLUE }}
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{ duration: 0.8, ease: "easeInOut", repeat: Infinity }}
      />
    </div>
  </motion.div>
);

// ─── Announcement Bar ──────────────────────────────────────────────────────────

const AnnouncementBar = () => {
  const t = useLang();
  return (
    <div className="bg-[#FFCB05] text-slate-900 py-2 px-4 flex items-center justify-center gap-2 text-[13px] font-medium border-b border-[#f0bf00]">
      <Bell size={15} className="shrink-0 text-orange-600" />
      <p className="text-center leading-snug">
        {t.upgradedYearNotice} {" "}
        <span className="text-[#0057A0] font-bold underline cursor-pointer">{t.here}</span>
      </p>
    </div>
  );
};

// ─── Navbar ────────────────────────────────────────────────────────────────────

const Navbar = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = React.useContext(LanguageContext);
  const t = useLang();
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav className="bg-[#0076D4] text-white w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        {/* Logo */}
        <button onClick={() => { navigate("/"); setMobileOpen(false); }} className="shrink-0 hover:opacity-80 transition-opacity">
          <img src="/irembo-gov.svg" alt="IremboGov" className="h-7" />
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1 ml-auto text-sm font-medium">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors">
            <HelpCircle size={15} />{t.supportCenter}
          </button>
          <button onClick={() => navigate("/signup")} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors">
            <UserPlus size={15} />{t.signUp}
          </button>
          <button onClick={() => navigate("/signin")} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors">
            <LogIn size={15} />{t.logIn}
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-1.5 ml-1 rounded-full bg-[#00b8d4] border border-[#00a0bb] px-4 py-2 text-sm font-semibold hover:bg-[#00a0bb] transition-colors"
          >
            <Search size={14} />{t.findApplications}
          </button>

          {/* Language pill — full word matching real site */}
          <div className="relative ml-1" ref={langRef}>
            <button
              onClick={() => setLangOpen((o) => !o)}
              className="flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3.5 py-2 text-sm font-semibold hover:bg-white/20 transition-colors"
            >
              <Globe size={14} />
              {language}
              <ChevronDown size={12} className={`transition-transform ${langOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
                  className="absolute right-0 mt-2 w-44 rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-xl z-50 overflow-hidden"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => { setLanguage(lang); setLangOpen(false); }}
                      className={`flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors ${lang === language ? "bg-blue-50 font-semibold text-[#0076D4]" : "text-slate-700 hover:bg-slate-50"}`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-400 w-5">{langCode[lang]}</span>
                        {lang}
                      </span>
                      {lang === language && <Check size={14} className="text-[#0076D4]" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-white/20"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              <button className="flex items-center gap-2 py-2.5 px-3 rounded-lg hover:bg-white/10 text-sm text-left">
                <HelpCircle size={16} />{t.supportCenter}
              </button>
              <button onClick={() => { navigate("/signup"); setMobileOpen(false); }} className="flex items-center gap-2 py-2.5 px-3 rounded-lg hover:bg-white/10 text-sm text-left">
                <UserPlus size={16} />{t.signUp}
              </button>
              <button onClick={() => { navigate("/signin"); setMobileOpen(false); }} className="flex items-center gap-2 py-2.5 px-3 rounded-lg hover:bg-white/10 text-sm text-left">
                <LogIn size={16} />{t.logIn}
              </button>
              <button onClick={() => { navigate("/dashboard"); setMobileOpen(false); }} className="flex items-center gap-2 py-2.5 px-3 rounded-lg bg-white/20 text-sm font-semibold text-left mt-1">
                <Search size={16} />{t.findApplications}
              </button>
              <div className="mt-2 pt-2 border-t border-white/20">
                <p className="text-xs text-white/50 px-3 mb-1">Language</p>
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => { setLanguage(lang); setMobileOpen(false); }}
                    className={`flex w-full items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${lang === language ? "bg-white/20 font-semibold" : "hover:bg-white/10"}`}
                  >
                    <span>{langCode[lang]} — {lang}</span>
                    {lang === language && <Check size={14} />}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ─── Hero ──────────────────────────────────────────────────────────────────────

const Hero = () => {
  const navigate = useNavigate();
  const t = useLang();
  const [searchInput, setSearchInput] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) navigate(`/dashboard?search=${encodeURIComponent(searchInput)}`);
  };

  return (
    <header className="bg-[#0076D4] text-white pt-14 pb-16 px-4 relative overflow-hidden">
      {/* Decorative blob — matches real Irembo site right-side wave shape */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          viewBox="0 0 600 400"
          className="absolute right-0 top-0 h-full w-auto opacity-10"
          preserveAspectRatio="xMaxYMid slice"
          aria-hidden="true"
        >
          <ellipse cx="520" cy="80"  rx="200" ry="160" fill="white" />
          <ellipse cx="480" cy="300" rx="160" ry="130" fill="white" />
          <ellipse cx="580" cy="200" rx="120" ry="200" fill="white" />
        </svg>
      </div>

      <div className="max-w-2xl mx-auto text-center relative z-10">
        {/* "Welcome" — plain, matching real site (no subtitle) */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
          className="text-4xl md:text-5xl font-bold mb-8 tracking-tight"
        >
          {t.welcome}
        </motion.h1>

        {/* Search bar — rectangle shape, no icon inside, matching real site */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.12 }}
          className="flex max-w-2xl mx-auto shadow-md"
        >
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="flex-1 bg-white text-slate-900 h-13 px-5 text-sm placeholder-slate-400 focus:outline-none border-0 min-w-0"
            style={{ height: "52px" }}
          />
          <button
            type="submit"
            className="bg-[#1a6fba] hover:bg-[#155fa0] text-white font-semibold text-sm transition-colors flex items-center gap-2 px-6 shrink-0 border-l border-[#1565a8]"
            style={{ height: "52px" }}
          >
            <Search size={16} />
            {t.searchBtn}
          </button>
        </motion.form>
      </div>
    </header>
  );
};



// ─── Intro Strip ───────────────────────────────────────────────────────────────

const IntroStrip = () => {
  const t = useLang();
  return (
    <section className="bg-[#EBF3FF] rounded-2xl p-5 my-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          {/* Megaphone icon — circle with border, no inner white ring, matching real site */}
          <div className="h-14 w-14 shrink-0 rounded-full border-[3px] border-[#4A8EFF] bg-[#D6E9FF] flex items-center justify-center">
            <img src="/announcement-01.svg" alt="" className="h-7 w-7" />
          </div>
          <div className="max-w-2xl">
            <h3 className="text-sm font-bold text-slate-900">{t.servicesOnUpgraded}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {t.introDescription}
            </p>
          </div>
        </div>
        {/* Explore with external-link arrow — matches real site button style */}
        <button className="inline-flex items-center gap-2 self-start md:self-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0076D4] hover:bg-blue-700 rounded-lg transition-colors shrink-0">
          {t.open} <ExternalLink size={14} />
        </button>
      </div>
    </section>
  );
};

// ─── Service Grid ──────────────────────────────────────────────────────────────

const SectionGrid = ({ columns }: { columns: string[][] }) => (
  <div className="grid gap-x-10 md:grid-cols-3 pb-2">
    {columns.map((col, i) => (
      <div key={i}>
        {col.map((item) => (
          <a key={item} href="#" className="block py-1.5 text-[13px] text-slate-700 hover:text-[#0076D4] hover:underline transition-colors leading-relaxed">
            {item}
          </a>
        ))}
      </div>
    ))}
  </div>
);

// ─── Service Section — collapsible on mobile ───────────────────────────────────

const ServiceSectionItem = ({ title, columns }: ServiceSection) => {
  const [open, setOpen] = useState(false);

  return (
    <section className="border-b border-slate-100">
      {/* Desktop: always expanded title row */}
      <div className="hidden md:block py-6">
        <h2 className="text-[15px] font-bold text-slate-900 mb-3">{title}</h2>
        <SectionGrid columns={columns} />
      </div>

      {/* Mobile: accordion */}
      <div className="md:hidden">
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-full flex items-center justify-between py-4 text-left"
        >
          <span className="text-[15px] font-bold text-slate-900">{title}</span>
          <ChevronRight size={16} className={`text-slate-400 transition-transform shrink-0 ${open ? "rotate-90" : ""}`} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pb-4">
                {columns.flat().map((item) => (
                  <a key={item} href="#" className="block py-1.5 text-[13px] text-slate-700 hover:text-[#0076D4] hover:underline transition-colors leading-relaxed">
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

// ─── Footer ────────────────────────────────────────────────────────────────────

const Footer = () => {
  const t = useLang();
  return (
    <footer className="bg-white border-t border-slate-100 px-4 sm:px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-col gap-3 md:flex-row md:items-center md:justify-between text-sm text-slate-500">

        {/* Copyright — plain text, no logo, matching real site */}
        <p className="text-xs text-slate-500 whitespace-nowrap">
          {t.footerCopyright}
        </p>

        {/* Center links — Support Center, Visit the IremboPlus, Follow us on + icons */}
        <div className="flex flex-wrap items-center gap-4">
          <a href="#" className="inline-flex items-center gap-1.5 text-[#0076D4] font-medium hover:text-blue-700 text-sm">
            <HelpCircle size={14} /> {t.supportCenter}
          </a>
          <a href="#" className="inline-flex items-center gap-1.5 text-[#6C3AC7] font-medium hover:text-violet-700 text-sm">
            {t.visitPlus} <ArrowRight size={13} />
          </a>
          <span className="text-slate-400 text-sm flex items-center gap-2">
            {t.followUs}
            <a href="#" aria-label="X / Twitter" className="hover:text-slate-700 transition-colors"><Twitter size={15} /></a>
            <a href="#" aria-label="Instagram"   className="hover:text-slate-700 transition-colors"><Instagram size={15} /></a>
            <a href="#" aria-label="Facebook"    className="hover:text-slate-700 transition-colors"><Facebook size={15} /></a>
            <a href="#" aria-label="LinkedIn"    className="hover:text-slate-700 transition-colors"><Linkedin size={15} /></a>
          </span>
        </div>

        {/* Right links */}
        <div className="flex items-center gap-4 text-sm">
          <a href="#" className="text-slate-500 hover:text-slate-900">{t.termsOfUse}</a>
          <a href="#" className="text-slate-500 hover:text-slate-900">{t.systemStatus}</a>
        </div>

      </div>
    </footer>
  );
};

// ─── Auth shared ───────────────────────────────────────────────────────────────

const AuthPageHeader = () => {
  const { language } = React.useContext(LanguageContext);
  const t = useLang();
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
      <span className="text-base tracking-tight text-slate-900">
        <span className="font-bold">irembo</span><span className="font-normal text-slate-400">{t.account}</span>
      </span>
      <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm text-slate-600">
        <Globe size={13} />
        <span>{langCode[language]} — {language}</span>
      </div>
    </header>
  );
};

/** Phone input with +250 prefix, matching real Irembo */
const PhoneInput = ({ placeholder }: { placeholder: string }) => (
  <div className="flex rounded-xl border border-slate-200 bg-slate-50 overflow-hidden focus-within:border-[#0076D4] focus-within:ring-2 focus-within:ring-[#0076D4]/10 transition">
    <div className="flex items-center gap-1.5 px-3 border-r border-slate-200 bg-white shrink-0">
      <span className="text-lg leading-none">🇷🇼</span>
      <span className="text-sm font-medium text-slate-700">+250</span>
    </div>
    <input
      type="tel"
      placeholder={placeholder}
      className="flex-1 bg-transparent px-3 py-2.5 text-sm text-slate-900 outline-none"
    />
  </div>
);

const PasswordInput = ({ placeholder, show, onToggle }: { placeholder: string; show: boolean; onToggle: () => void }) => (
  <div className="relative">
    <input
      type={show ? "text" : "password"}
      placeholder={placeholder}
      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 pr-11 text-sm text-slate-900 outline-none transition focus:border-[#0076D4] focus:ring-2 focus:ring-[#0076D4]/10"
    />
    <button type="button" onClick={onToggle} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
      {show ? <EyeOff size={16} /> : <Eye size={16} />}
    </button>
  </div>
);

const TabToggle = ({ useEmail, setUseEmail, t }: { useEmail: boolean; setUseEmail: (v: boolean) => void; t: Record<string, string> }) => (
  <div className="mb-5 flex rounded-full border border-slate-200 bg-slate-50 p-1">
    {[false, true].map((isEmail) => (
      <button
        key={String(isEmail)}
        type="button"
        onClick={() => setUseEmail(isEmail)}
        className={`flex-1 rounded-full py-2 text-sm font-semibold transition ${useEmail === isEmail ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}
      >
        {isEmail ? t.useEmail : t.usePhoneNumber}
      </button>
    ))}
  </div>
);

// ─── Sign Up Page ──────────────────────────────────────────────────────────────

const SignUpPage = () => {
  const [loading, setLoading] = useState(true);
  const [useEmail, setUseEmail] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();
  const t = useLang();

  useEffect(() => { const id = setTimeout(() => setLoading(false), 700); return () => clearTimeout(id); }, []);
  if (loading) return <AuthLoadingScreen />;

  return (
    <div className="min-h-screen bg-slate-50">
      <AuthPageHeader />
      <main className="flex min-h-[calc(100vh-65px)] items-start justify-center py-10 px-4">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{t.createAccountHeading}</h1>
            <p className="text-sm text-slate-500">{t.createAccountDescription}</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <TabToggle useEmail={useEmail} setUseEmail={setUseEmail} t={t} />

            <form onSubmit={(e) => { e.preventDefault(); navigate("/"); }} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {useEmail ? t.emailAddress : t.phoneNumber} *
                </label>
                {useEmail
                  ? <input type="email" placeholder="you@example.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-[#0076D4] focus:ring-2 focus:ring-[#0076D4]/10" />
                  : <PhoneInput placeholder={t.phonePlaceholder} />
                }
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">{t.password} *</label>
                <PasswordInput placeholder={t.passwordPlaceholderCreate} show={showPass} onToggle={() => setShowPass((s) => !s)} />
                <p className="mt-1.5 text-xs text-slate-400">{t.passwordHint}</p>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">{t.confirmPassword} *</label>
                <PasswordInput placeholder={t.passwordPlaceholderConfirm} show={showConfirm} onToggle={() => setShowConfirm((s) => !s)} />
              </div>

              <button type="submit" className="w-full rounded-full bg-slate-950 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors">
                {t.continue}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-slate-400">{t.termsNotice}</p>
            <p className="mt-3 text-center text-sm text-slate-500">
              {t.alreadyHaveAccount}{" "}
              <button onClick={() => navigate("/signin")} className="text-[#0076D4] font-semibold hover:underline">{t.logIn}</button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

// ─── Sign In Page ──────────────────────────────────────────────────────────────

const SignInPage = () => {
  const [loading, setLoading] = useState(true);
  const [useEmail, setUseEmail] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();
  const t = useLang();

  useEffect(() => { const id = setTimeout(() => setLoading(false), 600); return () => clearTimeout(id); }, []);
  if (loading) return <AuthLoadingScreen />;

  return (
    <div className="min-h-screen bg-slate-50">
      <AuthPageHeader />
      <main className="flex min-h-[calc(100vh-65px)] items-start justify-center py-10 px-4">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-1.5">
            <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-[#0076D4]/10 text-[#0076D4]">
              <LogIn size={24} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{t.signInTitle}</h1>
            <p className="text-sm text-slate-500">{t.signInSubtitle}</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <TabToggle useEmail={useEmail} setUseEmail={setUseEmail} t={t} />

            <form onSubmit={(e) => { e.preventDefault(); navigate("/"); }} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {useEmail ? t.emailAddress : t.phoneNumber}
                </label>
                {useEmail
                  ? <input type="email" placeholder="you@example.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-[#0076D4] focus:ring-2 focus:ring-[#0076D4]/10" />
                  : <PhoneInput placeholder={t.phonePlaceholder} />
                }
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">{t.password}</label>
                <PasswordInput placeholder={t.passwordPlaceholderEnter} show={showPass} onToggle={() => setShowPass((s) => !s)} />
              </div>

              <div className="text-right">
                <button type="button" className="text-xs font-semibold text-[#0076D4] hover:underline">{t.forgotPassword}</button>
              </div>

              <button type="submit" className="w-full rounded-full bg-slate-950 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors">
                {t.signInButton}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-slate-400">{t.termsNotice}</p>
            <p className="mt-3 text-center text-sm text-slate-500">
              {t.noAccount}{" "}
              <button onClick={() => navigate("/signup")} className="text-[#0076D4] font-semibold hover:underline">{t.signUp}</button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

// ─── Landing Page ──────────────────────────────────────────────────────────────

const LandingPage = () => {
  const t = useLang();
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="sticky top-0 z-[60]">
        <AnnouncementBar />
        <Navbar />
      </div>
      <Hero />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 pb-14">
        <IntroStrip />

        <div className="mb-3">
          <h2 className="text-lg font-bold text-slate-900">{t.allServices}</h2>
          <p className="text-sm text-slate-500 mt-0.5">{t.allServicesDesc}</p>
        </div>

        <div>
          {SERVICE_SECTIONS.map((s) => (
            <ServiceSectionItem key={s.title} title={s.title} columns={s.columns} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

// ─── Dashboard (Search Results) ────────────────────────────────────────────────

const Dashboard = () => {
  const navigate = useNavigate();
  const { language } = React.useContext(LanguageContext);
  const t = useLang();
  const searchQuery = new URLSearchParams(window.location.search).get("search") || "";
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState<ServiceSection[]>([]);

  useEffect(() => {
    const id = setTimeout(() => {
      const q = searchQuery.toLowerCase();
      setResults(
        SERVICE_SECTIONS
          .map((s) => ({ title: s.title, columns: s.columns.map((col) => col.filter((item) => item.toLowerCase().includes(q))) }))
          .filter((s) => s.columns.some((col) => col.length > 0))
      );
      setLoading(false);
    }, 800);
    return () => clearTimeout(id);
  }, [searchQuery]);

  if (loading) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <LogoLoader />
    </div>
  );

  const total = results.reduce((n, s) => n + s.columns.reduce((m, col) => m + col.length, 0), 0);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="sticky top-0 z-[60]">
        <AnnouncementBar />
        <Navbar />
      </div>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-[#0076D4] text-sm font-medium mb-6">
          <ArrowLeft size={17} />{t.backToHome}
        </button>

        <h1 className="text-2xl font-bold text-slate-900 mb-1">{t.searchResults}</h1>
        <p className="text-slate-500 text-sm mb-6">
          {(translations[language].foundServices as (c: number, q: string) => string)(total, searchQuery)}
        </p>

        {total === 0 ? (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="border-y border-slate-200 py-16 text-center">
            <Search size={40} className="mx-auto text-slate-300 mb-4" />
            <h2 className="text-xl font-bold text-slate-800 mb-1">{t.noServicesFound}</h2>
            <p className="text-slate-500 text-sm">{t.tryKeywords}</p>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            {results.map((s) => (
              <section key={s.title}>
                <div className="flex items-center gap-2 mb-3">
                  <h2 className="text-[15px] font-bold text-slate-900">{s.title}</h2>
                  <span className="text-xs bg-slate-100 text-slate-500 rounded-full px-2 py-0.5 font-medium">
                    {s.columns.reduce((n, col) => n + col.length, 0)}
                  </span>
                </div>
                <SectionGrid columns={s.columns} />
              </section>
            ))}
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
};

// ─── App Root ──────────────────────────────────────────────────────────────────

export default function App() {
  const [splash, setSplash] = useState(true);
  const [language, setLanguage] = useState<Language>("English");

  useEffect(() => {
    const id = window.setTimeout(() => setSplash(false), SPLASH_MS);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <>
      <AnimatePresence>{splash && <SplashScreen />}</AnimatePresence>

      {!splash && (
        <LanguageContext.Provider value={{ language, setLanguage }}>
          <BrowserRouter>
            <Routes>
              <Route path="/"          element={<LandingPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/signup"    element={<SignUpPage />} />
              <Route path="/signin"    element={<SignInPage />} />
            </Routes>
            <AIAssistant />
          </BrowserRouter>
        </LanguageContext.Provider>
      )}
    </>
  );
}
