import { useMemo } from 'react';
import { Link } from 'react-router-dom'; // Import de Link
import { dataService, computeKpis } from '../services/dataService';

export default function DashboardKpi() {
  const user = dataService.getCurrentUser();
  const kpis = useMemo(() => computeKpis(user.id), [user.id]);

  const completed = kpis.total - kpis.enRetard; // approximation démo
  const completionRate = kpis.total > 0 ? Math.round((completed / kpis.total) * 100) : 0;

  return (
    <div className="kpi-tiles">
      <KpiTile
        icon={<i className="fas fa-check"></i>}
        iconClass="success"
        title="Tâches terminées"
        value={`${completed}/${kpis.total}`}
        hint={`+2 depuis hier`}
      />
      <KpiTile
        icon={<i className="far fa-clock"></i>}
        iconClass="info"
        title="Temps moyen"
        value={`${Math.round((kpis.tempsTotal || 0) / Math.max(kpis.total, 1))} min`}
        hint={`-5 min vs moyenne`}
      />
      <KpiTile
        icon={<i className="fas fa-bolt"></i>}
        iconClass="warning"
        title="Productivité"
        value={`${Math.max(0, Math.min(100, completionRate))}%`}
        hint={`+12% cette semaine`}
      />
    </div>
  );
}

function KpiTile({ icon, iconClass, title, value, hint }) {
  return (
    <div className="kpi-tile">
      <div className={`kpi-icon ${iconClass}`}>{icon}</div>
      <div className="kpi-text">
        <h4>{title}</h4>
        <div className="kpi-value-large">{value}</div>
        {hint && <div className="kpi-subtle">{hint}</div>}
      </div>
    </div>
  )
}


