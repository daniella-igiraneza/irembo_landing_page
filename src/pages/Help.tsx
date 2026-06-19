import { Link } from "react-router-dom";

export default function Help() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.3),_transparent_45%),linear-gradient(180deg,rgba(15,23,42,0.65),rgba(15,23,42,0.95))]" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center opacity-70" />
        <div className="relative z-10">
          <header className="flex items-center justify-between px-6 py-6 text-white max-w-7xl mx-auto">
            <div className="text-2xl font-semibold tracking-tight">irembo<span className="font-light">Gov</span> Support</div>
            <div className="flex items-center gap-8 text-sm font-medium">
              <Link to="/help" className="hover:text-slate-200">Contact Us</Link>
              <button className="flex items-center gap-1 hover:text-slate-200">English <span className="text-base">?</span></button>
            </div>
          </header>

          <div className="mx-auto max-w-5xl px-6 pb-20 pt-24 text-center text-white">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">How can we help you today?</h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
              Find Knowledge base content for the Upgraded IremboGov <span className="text-amber-300">here.</span>
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row items-center justify-center">
              <div className="relative w-full sm:w-[520px]">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-xl">??</span>
                <input
                  type="text"
                  placeholder="Enter your search term here..."
                  className="w-full rounded-full border border-white/30 bg-white/90 py-4 pl-14 pr-5 text-slate-900 shadow-xl focus:border-blue-400 focus:outline-none"
                />
              </div>
              <button className="rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white shadow-lg hover:bg-blue-500 transition">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Family", description: "Information about marriage, birth, certificate of being single and other family services provided by MINALOC." },
            { title: "Immigration and Emigration", description: "Information about e-Passports, visa applications, permits and other services provided by DGIE." },
            { title: "Identification", description: "Information about the identification services; application for National ID, ID correction, and ID replacement provided by NIDA." },
            { title: "Land Services", description: "Information about title transfer, e-payment services, title update details, and other services provided by NLA." },
            { title: "Car and Motor Services", description: "Information about driving licences, motor vehicle inspection, traffic fines, transport authorisation and other car services." },
            { title: "Health", description: "Information about covid-19 tests, yellow fever, and community-based health insurance (mutuelle)." },
          ].map((card) => (
            <div key={card.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-lg">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-3xl">??</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{card.title}</h3>
              <p className="text-slate-600 leading-7">{card.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-slate-900">Driving license correction (2)</h2>
              <button className="rounded-lg bg-blue-600 px-4 py-2 text-white text-sm hover:bg-blue-500 transition">View all (22)</button>
            </div>
            <div className="space-y-4">
              <a href="#" className="block rounded-2xl border border-slate-200 px-4 py-4 text-slate-900 transition hover:bg-slate-50">
                <p className="font-semibold">How to Apply for Correction of a Driver's License.</p>
              </a>
              <a href="#" className="block rounded-2xl border border-slate-200 px-4 py-4 text-slate-900 transition hover:bg-slate-50">
                <p className="font-semibold">How to Apply for Correction of a Provisional Driver's License.</p>
              </a>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-slate-900">Popular support topics</h2>
            </div>
            <ul className="space-y-3 text-slate-600">
              <li className="rounded-2xl border border-slate-200 p-4 hover:bg-slate-50 transition">How to access Irembo services</li>
              <li className="rounded-2xl border border-slate-200 p-4 hover:bg-slate-50 transition">IremboAccount registration guide</li>
              <li className="rounded-2xl border border-slate-200 p-4 hover:bg-slate-50 transition">Password reset and account recovery</li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8 px-6 text-slate-600">
        <div className="max-w-7xl mx-auto flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>� Copyright Irembo 2026 All rights reserved</p>
          <div className="flex items-center gap-4 text-slate-500">
            <span>Follow us on</span>
            <a href="#" className="hover:text-slate-900">f</a>
            <a href="#" className="hover:text-slate-900">t</a>
            <a href="#" className="hover:text-slate-900">in</a>
          </div>
        </div>
      </footer>
    </div>
  );
}




