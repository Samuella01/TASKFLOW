import { useMemo } from 'react';
import { dataService } from '../services/dataService';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Pie, Bar } from 'react-chartjs-2';

// Enregistrer les composants de Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function StatisticsView() {
  const user = dataService.getCurrentUser();
  const taches = dataService.listTasks(user.id);

  const stats = useMemo(() => {
    const total = taches.length;
    const completed = taches.filter(t => t.statut === 'terminee').length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    const avgTime = taches.length > 0 
      ? Math.round(taches.reduce((sum, t) => sum + (t.temps_estime || 0), 0) / taches.length)
      : 0;
    
    const categoryStats = taches.reduce((acc, t) => {
      const cat = t.categorie_id || 'autre';
      if (!acc[cat]) acc[cat] = { count: 0, completed: 0, totalTime: 0 };
      acc[cat].count++;
      if (t.statut === 'terminee') acc[cat].completed++;
      acc[cat].totalTime += t.temps_estime || 0;
      return acc;
    }, {});

    return {
      total,
      completed,
      completionRate,
      avgTime,
      categoryStats
    };
  }, [taches]);

  // Données pour les graphiques
  const lineChartData = {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    datasets: [
      {
        label: 'Tâches créées',
        data: [12, 19, 8, 15, 22, 5, 18],
        borderColor: '#4361ee',
        backgroundColor: 'rgba(67, 97, 238, 0.1)',
        tension: 0.4,
      },
      {
        label: 'Tâches terminées',
        data: [8, 15, 6, 12, 18, 4, 14],
        borderColor: '#4cc9f0',
        backgroundColor: 'rgba(76, 201, 240, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const pieChartData = {
    labels: ['Travail', 'Personnel', 'Étude'],
    datasets: [
      {
        data: [45, 30, 25],
        backgroundColor: [
          '#4361ee',
          '#4cc9f0', 
          '#7209b7',
        ],
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  };

  const barChartData = {
    labels: ['Travail', 'Personnel', 'Étude'],
    datasets: [
      {
        label: 'Temps estimé (min)',
        data: [120, 90, 60],
        backgroundColor: '#4361ee',
        borderColor: '#4361ee',
        borderWidth: 1,
      },
      {
        label: 'Temps réel (min)',
        data: [110, 85, 70],
        backgroundColor: '#4cc9f0',
        borderColor: '#4cc9f0',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 20,
        },
      },
    },
  };

  const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 20,
        },
      },
    },
  };

  return (
    <div className="statistics-container">
      {/* KPI Cards */}
      <section className="kpi-section">
        <div className="kpi-card">
          <div className="kpi-header">
            <h3>Taux de Complétion</h3>
            <div className="trend up">
              <i className="fas fa-arrow-up"></i> 12%
            </div>
          </div>
          <div className="kpi-value">{stats.completionRate}%</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${stats.completionRate}%` }}></div>
          </div>
          <div className="kpi-comparison">vs 75% semaine dernière</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <h3>Tâches Terminées</h3>
            <div className="trend u p">
              <i className="fas fa-arrow-up"></i> 8%
            </div>
          </div>
          <div className="kpi-value">{stats.completed}</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${(stats.completed / stats.total) * 100}%` }}></div>
          </div>
          <div className="kpi-comparison">sur {stats.total} tâches totales</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <h3>Temps Moyen/Tâche</h3>
            <div className="trend down">
              <i className="fas fa-arrow-down"></i> 15%
            </div>
          </div>
          <div className="kpi-value">{stats.avgTime} min</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '45%' }}></div>
          </div>
          <div className="kpi-comparison">vs 45 min semaine dernière</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <h3>Efficacité IA</h3>
            <div className="trend up">
              <i className="fas fa-arrow-up"></i> 5%
            </div>
          </div>
          <div className="kpi-value">92%</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '92%' }}></div>
          </div>
          <div className="kpi-comparison">Précision des estimations</div>
        </div>
      </section>

      {/* Charts Section */}
      <section className="charts-section">
        <div className="chart-card wide">
          <div className="chart-header">
            <h3>Évolution de la Productivité</h3>
            <div className="chart-legend">
              <span className="legend-item">
                <i className="fas fa-square" style={{ color: '#4361ee' }}></i> Tâches créées
              </span>
              <span className="legend-item">
                <i className="fas fa-square" style={{ color: '#4cc9f0' }}></i> Tâches terminées
              </span>
            </div>
          </div>
          <div className="chart-container" style={{ height: '300px' }}>
            <Line data={lineChartData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3>Répartition par Catégorie</h3>
          </div>
          <div className="chart-container" style={{ height: '300px' }}>
            <Pie data={pieChartData} options={pieChartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3>Précision des Estimations</h3>
          </div>
          <div className="chart-container" style={{ height: '300px' }}>
            <Bar data={barChartData} options={chartOptions} />
          </div>
        </div>
      </section>

      {/* Detailed Statistics */}
      <section className="detailed-stats">
        <div className="section-header">
          <h2>Analyse Détailée</h2>
          <div className="view-options">
            <button className="active">
              <i className="fas fa-table"></i> Tableau
            </button>
            <button>
              <i className="fas fa-list"></i> Liste
            </button>
          </div>
        </div>

        <div className="stats-table">
          <div className="table-header">
            <div>Catégorie</div>
            <div>Tâches</div>
            <div>Taux Compl.</div>
            <div>Temps Moyen</div>
            <div>Efficacité</div>
            <div>Détails</div>
          </div>
          
          {Object.entries(stats.categoryStats).map(([category, data]) => (
            <div key={category} className="table-row">
              <div className="category-cell">
                <span className={`category-badge ${category}`}></span>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </div>
              <div>{data.count}</div>
              <div>{data.count > 0 ? Math.round((data.completed / data.count) * 100) : 0}%</div>
              <div>{data.count > 0 ? Math.round(data.totalTime / data.count) : 0} min</div>
              <div>
                <div className={`efficiency-score ${data.count > 0 && (data.completed / data.count) > 0.8 ? 'high' : 'medium'}`}>
                  {data.count > 0 ? Math.round((data.completed / data.count) * 100) : 0}%
                </div>
              </div>
              <div>
                <button className="details-btn">Voir</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Recommendations */}
      <section className="ai-recommendations">
        <div className="section-header">
          <h2>
            <i className="fas fa-robot"></i> Recommandations d'Optimisation
          </h2>
        </div>
        <div className="recommendations-grid">
          <div className="recommendation-card">
            <div className="recommendation-icon">
              <i className="fas fa-clock"></i>
            </div>
            <h3>Optimiser les tâches du matin</h3>
            <p>Votre productivité est 23% plus élevée entre 9h et 11h. Planifiez les tâches complexes durant cette période.</p>
          </div>
          <div className="recommendation-card">
            <div className="recommendation-icon">
              <i className="fas fa-tags"></i>
            </div>
            <h3>Regrouper les tâches similaires</h3>
            <p>Les tâches similaires prennent 15% moins de temps lorsqu'elles sont regroupées par catégorie.</p>
          </div>
          <div className="recommendation-card">
            <div className="recommendation-icon">
              <i className="fas fa-calendar-check"></i>
            </div>
            <h3>Réviser les estimations</h3>
            <p>Vos tâches prennent en moyenne 12% plus de temps que prévu. Ajustez vos estimations.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
