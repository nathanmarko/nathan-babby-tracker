import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function Statistics({ babyData }) {
  const navigate = useNavigate();
  const [period, setPeriod] = useState('semaine');

  // Calculs statistiques
  const getStats = () => {
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    // Filtrer les données de la semaine
    const weekFeedings = babyData.feedings.filter(f => new Date(f.date) >= weekAgo);
    const weekSleeps = babyData.sleeps.filter(s => new Date(s.date) >= weekAgo);
    const weekDiapers = babyData.diapers.filter(d => new Date(d.date) >= weekAgo);

    // Calcul moyenne sommeil
    const avgSleep = weekSleeps.length > 0 
      ? weekSleeps.reduce((acc, sleep) => {
          const bedtime = new Date(`2000-01-01 ${sleep.bedtime}`);
          const wakeup = new Date(`2000-01-01 ${sleep.wakeup}`);
          let duration = (wakeup - bedtime) / (1000 * 60 * 60); // en heures
          if (duration < 0) duration += 24; // si le réveil est le lendemain
          return acc + duration;
        }, 0) / weekSleeps.length
      : 0;

    return {
      feedings: weekFeedings.length,
      avgSleep: avgSleep.toFixed(1),
      diapers: weekDiapers.length
    };
  };

  const stats = getStats();

  // Données pour le graphique simple
  const generateSleepChart = () => {
    const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
    const sleepHours = [10.5, 11.2, 9.8, 10.9, 11.5, 10.1, 11.8]; // Données d'exemple
    
    return days.map((day, index) => ({
      day,
      hours: sleepHours[index],
      percentage: (sleepHours[index] / 12) * 100
    }));
  };

  const chartData = generateSleepChart();

  // Recommandations simples
  const getRecommendations = () => {
    const recommendations = [];
    
    if (stats.avgSleep < 10) {
      recommendations.push("• Bébé dort moins de 10h/nuit en moyenne. Essayez de coucher plus tôt.");
    } else if (stats.avgSleep > 11) {
      recommendations.push("• Excellent sommeil ! Bébé dort bien.");
    }
    
    if (stats.feedings > 35) {
      recommendations.push("• Beaucoup de repas cette semaine. Bébé grandit bien !");
    }
    
    if (stats.diapers < 20) {
      recommendations.push("• Peu de changements de couches. Surveillez l'hydratation.");
    }

    if (recommendations.length === 0) {
      recommendations.push("• Tout semble normal ! Continuez comme ça.");
    }
    
    return recommendations;
  };

  return (
    <div className="statistics">
      <header className="page-header">
        <button onClick={() => navigate('/')} className="back-btn">
          <ArrowLeft size={24} />
        </button>
        <h1>Statistiques</h1>
        <select 
          value={period} 
          onChange={(e) => setPeriod(e.target.value)}
          className="period-select"
        >
          <option value="semaine">Semaine</option>
          <option value="mois">Mois</option>
        </select>
      </header>

      <div className="stats-container">
        <div className="summary-stats">
          <h3>Résumé Global</h3>
          <div className="stat-cards">
            <div className="stat-card feeding">
              <div className="stat-icon">🍼</div>
              <div className="stat-info">
                <div className="stat-number">{stats.feedings}</div>
                <div className="stat-label">Repas cette semaine</div>
              </div>
            </div>
            
            <div className="stat-card sleep">
              <div className="stat-icon">😴</div>
              <div className="stat-info">
                <div className="stat-number">{stats.avgSleep}h</div>
                <div className="stat-label">Sommeil/nuit moyen</div>
              </div>
            </div>
            
            <div className="stat-card diaper">
              <div className="stat-icon">👶</div>
              <div className="stat-info">
                <div className="stat-number">{stats.diapers}</div>
                <div className="stat-label">Couches changées</div>
              </div>
            </div>
          </div>
        </div>

        <div className="chart-section">
          <h3>Graphique Sommeil</h3>
          <div className="chart-container">
            <div className="chart-title">Heures par nuit</div>
            <div className="simple-chart">
              {chartData.map((data, index) => (
                <div key={index} className="chart-bar-container">
                  <div className="chart-bar-label">{data.day}</div>
                  <div className="chart-bar">
                    <div 
                      className="chart-bar-fill"
                      style={{ height: `${data.percentage}%` }}
                    ></div>
                  </div>
                  <div className="chart-bar-value">{data.hours}h</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="recommendations-section">
          <h3>💡 Recommandations</h3>
          <div className="recommendations-card">
            <div className="recommendations-title">Patterns détectés:</div>
            <div className="recommendations-list">
              {getRecommendations().map((rec, index) => (
                <p key={index}>{rec}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Statistics;

