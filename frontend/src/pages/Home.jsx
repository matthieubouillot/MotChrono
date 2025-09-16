import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import socket from "../utils/socket";

function Home() {
  const [pseudo, setPseudo] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [mode, setMode] = useState(null); // null | 'create' | 'join'
  const navigate = useNavigate();

  useEffect(() => {
    // Réinitialiser le pseudo à chaque retour à l'accueil
    setPseudo("");
    setRoomCode("");
  }, []);

  const handleCreateRoom = () => {
    if (!pseudo.trim()) return alert("Entre ton pseudo !");
    socket.emit("createRoom", { pseudo }, (roomId) => {
      navigate(`/lobby/${roomId}`);
    });
  };

  const handleJoinRoom = () => {
    if (!pseudo.trim() || !roomCode.trim())
      return alert("Entre ton pseudo et le code !");
    socket.emit(
      "joinRoom",
      { pseudo, roomId: roomCode.toUpperCase() },
      (ok) => {
        if (ok) navigate(`/lobby/${roomCode.toUpperCase()}`);
        else alert("Salle introuvable ou pleine.");
      }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 space-y-6 text-center">
        <h1 className="text-3xl font-bold text-indigo-700">🎯 MotChrono</h1>
        <p className="text-sm text-gray-500">Joue en ligne avec tes amis</p>

        {mode === null && (
          <div className="flex flex-col gap-4 mt-6">
            <button
              onClick={() => setMode("create")}
              className="py-3 bg-indigo-600 text-white rounded-xl font-semibold shadow hover:bg-indigo-700 transition"
            >
              🚀 Créer une salle
            </button>
            <button
              onClick={() => setMode("join")}
              className="py-3 bg-green-600 text-white rounded-xl font-semibold shadow hover:bg-green-700 transition"
            >
              ✏️ Rejoindre une salle
            </button>
          </div>
        )}

        {mode === "create" && (
          <div className="space-y-4 mt-4 text-left">
            <label className="text-sm text-gray-700 font-medium">
              Ton pseudo
            </label>
            <input
              type="text"
              placeholder="Ex : El Diablo"
              value={pseudo}
              onChange={(e) => setPseudo(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={handleCreateRoom}
              className="w-full py-2 bg-indigo-600 text-white rounded-xl font-semibold shadow hover:bg-indigo-700 transition"
            >
              Créer
            </button>
            <button
              onClick={() => {
                setMode(null);
                setPseudo("");
              }}
              className="text-sm text-gray-500 hover:underline mt-2"
            >
              ⬅ Retour
            </button>
          </div>
        )}

        {mode === "join" && (
          <div className="space-y-4 mt-4 text-left">
            <label className="text-sm text-gray-700 font-medium">
              Ton pseudo
            </label>
            <input
              type="text"
              placeholder="Ex : El Diablo"
              value={pseudo}
              onChange={(e) => setPseudo(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <label className="text-sm text-gray-700 font-medium">
              Code de la salle
            </label>
            <input
              type="text"
              placeholder="ABCD"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={handleJoinRoom}
              className="w-full py-2 bg-green-600 text-white rounded-xl font-semibold shadow hover:bg-green-700 transition"
            >
              Rejoindre
            </button>
            <button
              onClick={() => {
                setMode(null);
                setPseudo("");
                setRoomCode("");
              }}
              className="text-sm text-gray-500 hover:underline mt-2"
            >
              ⬅ Retour
            </button>
          </div>
        )}
      </div>

      <p
        onClick={() => navigate("/rules")}
        className="mt-6 text-sm text-indigo-600 hover:underline cursor-pointer transition"
      >
        📘 Voir les règles du jeu
      </p>
      <p className="text-center text-sm text-gray-400 mt-4">
        <a href="/mentions-legales" className="underline hover:text-gray-600">
          Mentions légales
        </a>
      </p>
    </div>
  );
}

export default Home;