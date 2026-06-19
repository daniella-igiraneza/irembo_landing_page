import { Link } from 'react-router-dom';

export default function Explore() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex flex-col">
      <header className="pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Discover IremboPlus</h1>
          <p className="text-lg mb-8">Explore featured services, news and resources on IremboPlus.</p>
          <div className="flex justify-center">
            <a href="https://irembo.gov.rw" target="_blank" rel="noreferrer" className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl">Go to IremboPlus</a>
          </div>
        </div>
      </header>

      <main className="flex-1 bg-white rounded-t-3xl -mt-8 p-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Featured</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border rounded-lg shadow-sm">Featured content 1</div>
            <div className="p-6 border rounded-lg shadow-sm">Featured content 2</div>
            <div className="p-6 border rounded-lg shadow-sm">Featured content 3</div>
          </div>

          <div className="mt-8 text-center">
            <Link to="/" className="text-blue-600 hover:underline">Back to home</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
