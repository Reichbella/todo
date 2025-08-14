import React from "react";
import { useNavigate } from "react-router-dom";

const Accueil = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-purple-600 to-blue-500 text-white">
      <header className="bg-gray-500 bg-opacity-40 p-4 text-center shadow-lg">
        <h1 className="text-2xl sm:text-3xl font-bold">
          Task<span className="text-green-400">Zen</span>
        </h1>
      </header>

      <section className="flex flex-col md:flex-row flex-1">
        
        <div className="flex flex-col justify-center items-center text-center bg-white text-gray-800 p-6 sm:p-10 w-full md:w-1/2 min-h-[calc(100vh-120px)] md:min-h-0">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Bienvenue sur Task<span className="text-green-500">Zen</span>
          </h2>
          <p className="mb-6 text-base sm:text-lg font-medium">
            Votre Gestionnaire de Tâches Personnelles, simple et efficace.
          </p>
          <button
            onClick={() => navigate("/todo")}
            className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg text-lg cursor-pointer font-semibold shadow-lg transform transition duration-300 hover:scale-105"
          >
            Commencer 🚀
          </button>
        </div>

        <div
          className="hidden md:block md:w-1/2 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://i.pinimg.com/1200x/aa/94/95/aa94957971dd8b05485b91eee91c255a.jpg')",
          }}
        ></div>
      </section>

      <footer className="bg-gray-500 bg-opacity-40 p-4 flex flex-col md:flex-row justify-between items-center text-sm sm:text-base">
        <nav className="mb-2 md:mb-0 flex flex-wrap justify-center">
          <a
            href="#"
            className="mx-2 font-bold hover:text-green-400 transition"
          >
            À propos
          </a>
          <a
            href="#"
            className="mx-2 font-bold hover:text-green-400 transition"
          >
            Contact
          </a>
        </nav>
        <div className="flex flex-wrap justify-center">
          <a
            href="#"
            className="mx-2 font-bold hover:text-green-400 transition"
          >
            Facebook
          </a>
          <a
            href="#"
            className="mx-2 font-bold hover:text-green-400 transition"
          >
            Twitter
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Accueil;
