import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white gap-6">
      <h1 className="text-4xl font-bold">Bienvenue !</h1>
      <div className="flex gap-4">
        <Link to="/particulier" className="bg-blue-500 px-6 py-3 rounded hover:bg-blue-600 transition">
          Particulier
        </Link>
        <Link to="/pro" className="bg-green-500 px-6 py-3 rounded hover:bg-green-600 transition">
          Pro
        </Link>
      </div>
    </div>
  );
}
