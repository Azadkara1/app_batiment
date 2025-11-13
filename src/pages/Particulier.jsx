import { Link, Routes, Route } from 'react-router-dom';

export default function Particulier() {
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

function AccueilParticulier() { return <div>🏠 Accueil — Entreprises les mieux notées</div>; }
function MesAnnonces() { return <div>📋 Mes annonces</div>; }
function MesMessages() { return <div>💬 Mes messages</div>; }
function DeposerAnnonce() { return <div>🪚 Déposer une annonce (formulaire ici)</div>; }
function ProfilParticulier() { return <div>👤 Mon profil</div>; }
