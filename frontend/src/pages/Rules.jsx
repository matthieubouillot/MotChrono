import { useNavigate } from "react-router-dom";
import socket from "../utils/socket";

function Rules() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-indigo-700">📘 Règles du jeu</h1>
          <p className="text-sm text-gray-500">Bienvenue sur MotChrono ! Voici comment jouer :</p>
        </div>

        <div className="text-sm text-gray-700 space-y-3">
          <p><strong>🎯 Objectif :</strong> Retrouver le mot d'origine à partir des lettres mélangées.</p>
          <ul className="list-disc list-inside space-y-2">
            <li>La partie comporte <strong>5 manches</strong>.</li>
            <li>À chaque manche, un <strong>mot mélangé</strong> est affiché.</li>
            <li>Tu as <strong>2 minutes</strong> pour retrouver le bon mot.</li>
            <li>Tu peux faire autant d’essais que nécessaire.</li>
            <li>Si tu trouves le mot, tu passes directement à la suite.</li>
            <li>Si tu ne trouves pas, la manche se termine après 2 minutes.</li>
            <li>Le classement est fait selon le <strong>temps cumulé</strong> pour résoudre les mots.</li>
          </ul>
          <p className="pt-2 text-center font-medium text-indigo-600">
            🏆 Le plus rapide gagne la partie !
          </p>
        </div>

        <div className="space-y-3 pt-4">
          <button
            onClick={() => navigate("/")}
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-lg shadow transition"
          >
            🔙 Retour à l’accueil
          </button>
        </div>
      </div>
    </div>
  );
}

export default Rules;