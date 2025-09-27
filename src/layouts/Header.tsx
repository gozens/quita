// src/components/Header.tsx
import { Link } from "@inertiajs/react";

const Header = () => {
  return (
    <header className="bg-white shadow-sm py-4">
      <nav className="container mx-auto flex flex-col md:flex-row justify-between items-center px-4">
        <Link
          href="/"
          className="text-2xl font-serif font-bold text-quita-ochre mb-2 md:mb-0"
        >
          Quita
        </Link>
        <div className="flex flex-row space-x-4 md:space-x-6">
          <Link
            href="/"
            className="text-gray-600 hover:text-quita-brown font-semibold transition-colors duration-300"
          >
            Accueil
          </Link>
          <Link
            href="/quizzes"
            className="text-gray-600 hover:text-quita-brown font-semibold transition-colors duration-300"
          >
            Quiz
          </Link>
          <Link
            href="/news"
            className="text-gray-600 hover:text-quita-brown font-semibold transition-colors duration-300"
          >
            Actualités
          </Link>
          {/* Lien corrigé pour les localités */}
          <Link
            href="/locations"
            className="text-gray-600 hover:text-quita-brown font-semibold transition-colors duration-300"
          >
            Localités
          </Link>
          {/* Lien vers la page des personnalités */}
          <Link
            href="/personalities"
            className="text-gray-600 hover:text-quita-brown font-semibold transition-colors duration-300"
          >
            Personnalités
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
