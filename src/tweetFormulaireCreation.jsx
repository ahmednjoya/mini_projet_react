import { useState } from 'react';

export default function TweetFormulaireCreation({ onAjouterTweet }) {
  const [contenu, setContenu] = useState('');
  const [auteur, setAuteur] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (contenu.trim() === '' || auteur.trim() === '') {
      alert('Veuillez remplir tous les champs');
      return;
    }

    const nouveauTweet = {
      id: Date.now(),
      auteur: auteur,
      contenu: contenu,
      score: 0,
      comments: [],
      date: new Date().toLocaleDateString('fr-FR')
    };

    onAjouterTweet(nouveauTweet);
    setContenu('');
    setAuteur('');
  };

  return (
    <form className="formulaire-creation" onSubmit={handleSubmit}>
      <h2>Créer un nouveau tweet</h2>
      
      <div className="form-group">
        <label htmlFor="auteur">Votre nom:</label>
        <input
          id="auteur"
          type="text"
          value={auteur}
          onChange={(e) => setAuteur(e.target.value)}
          placeholder="Entrez votre nom d'utilisateur"
        />
      </div>

      <div className="form-group">
        <label htmlFor="contenu">Votre tweet:</label>
        <textarea
          id="contenu"
          value={contenu}
          onChange={(e) => setContenu(e.target.value)}
          placeholder="Écrivez quelque chose..."
          rows="4"
        />
      </div>

      <button type="submit" className="btn-publier">
        Publier le tweet
      </button>
    </form>
  );
}
