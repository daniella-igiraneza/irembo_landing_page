export default function Login() {
  return (
    <div className="h-screen flex items-center justify-center bg-blue-700 text-white">
      <div className="bg-white text-black p-6 rounded w-80">
        <h2 className="font-bold mb-3">Login</h2>
        <input className="w-full border p-2 mb-2" placeholder="Email" />
        <input className="w-full border p-2 mb-2" placeholder="Password" />
        <button className="w-full bg-blue-700 text-white p-2">Login</button>
      </div>
    </div>
  );
}