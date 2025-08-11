import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';

function Feeding({ babyData, setBabyData }) {
  const navigate = useNavigate();
  const [newFeeding, setNewFeeding] = useState({
    time: '',
    type: 'biberon',
    quantity: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const feeding = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      ...newFeeding
    };

    setBabyData(prev => ({
      ...prev,
      feedings: [...prev.feedings, feeding]
    }));

    // Réinitialiser le formulaire
    setNewFeeding({
      time: '',
      type: 'biberon',
      quantity: '',
      notes: ''
    });

    alert('Repas enregistré !');
  };

  return (
    <div className="feeding">
      <header className="page-header">
        <button onClick={() => navigate('/')} className="back-btn">
          <ArrowLeft size={24} />
        </button>
        <h1>Alimentation</h1>
        <div></div>
      </header>

      <div className="date-display">
        📅 Aujourd'hui - {new Date().toLocaleDateString('fr-FR')}
      </div>

      <div className="form-card">
        <h3>Nouveau Repas</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Heure: 🕐</label>
            <input
              type="time"
              value={newFeeding.time}
              onChange={(e) => setNewFeeding({...newFeeding, time: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Type:</label>
            <select
              value={newFeeding.type}
              onChange={(e) => setNewFeeding({...newFeeding, type: e.target.value})}
            >
              <option value="biberon">🍼 Biberon</option>
              <option value="allaitement">🤱 Allaitement</option>
              <option value="solide">🥄 Solide</option>
            </select>
          </div>

          <div className="form-group">
            <label>Quantité (ml):</label>
            <input
              type="number"
              value={newFeeding.quantity}
              onChange={(e) => setNewFeeding({...newFeeding, quantity: e.target.value})}
              placeholder="120"
            />
          </div>

          <div className="form-group">
            <label>Notes:</label>
            <input
              type="text"
              value={newFeeding.notes}
              onChange={(e) => setNewFeeding({...newFeeding, notes: e.target.value})}
              placeholder="Optionnel"
            />
          </div>

          <button type="submit" className="submit-btn">
            Enregistrer
          </button>
        </form>
      </div>

      <div className="history-card">
        <h3>Historique</h3>
        <div className="history-list">
          {babyData.feedings.length === 0 ? (
            <p className="no-data">Aucun repas enregistré</p>
          ) : (
            babyData.feedings.slice(-5).reverse().map(feeding => (
              <div key={feeding.id} className="history-item">
                <span className="icon">
                  {feeding.type === 'biberon' ? '🍼' : 
                   feeding.type === 'allaitement' ? '🤱' : '🥄'}
                </span>
                <span className="time">{feeding.time}</span>
                <span className="details">
                  {feeding.quantity}ml ({feeding.type})
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      <button 
        className="stats-btn"
        onClick={() => navigate('/statistics')}
      >
        📊 Voir Statistiques
      </button>
    </div>
  );
}

export default Feeding;

