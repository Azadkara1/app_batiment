import { Link, Routes, Route } from 'react-router-dom';

export default function Pro() {
  return (
    <div>
      <nav className="flex justify-around bg-gray-800 p-3 text-white">
        <Link to="">Accueil</Link>
        <Link to="annonces">Mes annonces</Link>
        <Link to="messages">Mes messages</Link>
        <Link to="deposer">Déposer une annonce</Link>
        <Link to="profil">Mon profil</Link>
      </nav>

      <div className="p-4">
        <Routes>
          <Route path="/" element={<AccueilParticulier />} />
          <Route path="annonces" element={<MesAnnonces />} />
          <Route path="messages" element={<MesMessages />} />
          <Route path="deposer" element={<DeposerAnnonce />} />
          <Route path="profil" element={<ProfilParticulier />} />
        </Routes>
      </div>
    </div>
  );
}

function AccueilPro() { return <div>🏠 Accueil — Chantiers pertinents</div>; }
function MesChantiers() { return <div>📋 Mes Chantiers</div>; }
function MesMessages() { return <div>💬 Mes messages</div>; }
function Performances() { return <div>🪚 Mes Performances</div>; }
function ProfilParticulier() { return <div>👤 Mon profil</div>; }
