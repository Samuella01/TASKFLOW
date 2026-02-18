import React, { useState, useEffect } from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import './App.css'
import './components/components.css'
import DashboardKpi from './components/DashboardKpi'
import TasksTable from './components/TasksTable'
import CalendarView from './components/CalendarView'
import StatisticsView from './components/StatisticsView'
import RecentTasks from './components/RecentTasks'
import Acceuil from './components/layout/pages/Acceuil' // Import de Acceuil
import CreateTask from './components/layout/pages/CreateTask' // Import du composant CreateTask
import { AuthProvider, useAuth } from './contexts/AuthContext'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const path = location.pathname;
    if (path === '/dashboard') setActiveTab('dashboard');
    else if (path === '/tasks') setActiveTab('tasks');
    else if (path === '/calendar') setActiveTab('calendar');
    else if (path === '/statistics') setActiveTab('statistics');
    else if (path === '/create-task') setActiveTab('tasks'); // Since create-task is related to tasks
  }, [location.pathname]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="dashboard-page">
            <DashboardKpi />
            <RecentTasks />
          </div>
        )
      case 'tasks':
        return <TasksTable />
      case 'calendar':
        return <CalendarView />
      case 'statistics':
        return <StatisticsView />
      default:
        return <DashboardKpi />
    }
  }

  // Importer les composants avec React.lazy
  const Register = React.lazy(() => import('./components/layout/pages/Register'));

  // Déterminer si on est sur une page publique (accueil, inscription) ou privée (dashboard, etc.)
  const isPublicPage = ['/', '/accueil', '/register'].includes(location.pathname);

  if (isPublicPage) {
    return (
      <Routes>
        <Route path="/" element={<Acceuil />} />
        <Route path="/accueil" element={<Acceuil />} />
        <Route path="/register" element={
          <React.Suspense fallback={<div>Chargement...</div>}>
            <Register />
          </React.Suspense>
        } />
      </Routes>
    );
  }

  return (
    <div className="app-container">
      {/* Barre latérale */}
      <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="logo" title="TaskFlow">
          <Link to="/dashboard" style={{ textDecoration: 'none', color: 'inherit' }}>
            <i className="fas fa-calendar-days"></i>
            {!sidebarCollapsed && <span>TaskFlow</span>}
          </Link>
        </div>

        <nav className="nav-menu">
          <ul>
            <li className={activeTab === 'dashboard' ? 'active' : ''}>
              <Link to="/dashboard" title="Tableau de bord" onClick={() => setActiveTab('dashboard')}>
                <i className="fas fa-house"></i>
                {!sidebarCollapsed && <span>Tableau de bord</span>}
              </Link>
            </li>
            <li className={activeTab === 'tasks' ? 'active' : ''}>
              <Link to="/tasks" title="Tâches" onClick={() => setActiveTab('tasks')}>
                <i className="fas fa-list-check"></i>
                {!sidebarCollapsed && <span>Tâches</span>}
              </Link>
            </li>
            <li className={activeTab === 'calendar' ? 'active' : ''}>
              <Link to="/calendar" title="Calendrier" onClick={() => setActiveTab('calendar')}>
                <i className="fas fa-calendar"></i>
                {!sidebarCollapsed && <span>Calendrier</span>}
              </Link>
            </li>
            <li className={activeTab === 'statistics' ? 'active' : ''}>
              <Link to="/statistics" title="Statistiques" onClick={() => setActiveTab('statistics')}>
                <i className="fas fa-chart-pie"></i>
                {!sidebarCollapsed && <span>Statistiques</span>}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="sidebar-footer">
          <button
            className="collapse-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            title={sidebarCollapsed ? 'Étendre le menu' : 'Réduire le menu'}
          >
            <i className={`fas ${sidebarCollapsed ? 'fa-angles-right' : 'fa-angles-left'}`}></i>
          </button>
        </div>
      </aside>

      {/* Contenu principal */}
      <main className="main-content">
        {/* En-tête */}
        <header className="main-header">
          <div className="header-left">
            <button
              className="menu-toggle"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              aria-label="Basculer le menu"
            >
            <i className="fas fa-bars"></i>
            </button>
            <div className="page-meta">
              <h1>{getPageTitle(activeTab)}</h1>
            </div>
          </div>
          <div className="header-right">
            <div className="header-search">
              <i className="fas fa-magnifying-glass"></i>
              <input placeholder="Rechercher…" aria-label="Rechercher" />
            </div>
            {activeTab === 'dashboard' && (
              <div className="notification-bell" style={{ marginRight: 'var(--spacing-md)' }}>
                <i className="fas fa-bell"></i>
                <span className="notification-badge">3</span>
              </div>
            )}
         
            {activeTab === 'calendar' && (
              <div className="view-options">
                <button className="active">
                  <i className="fas fa-calendar-day"></i> Jour
                </button>
                <button>
                  <i className="fas fa-calendar-week"></i> Semaine
                </button>
                <button>
                  <i className="fas fa-calendar-alt"></i> Mois
                </button>
              </div>
            )}
            {activeTab !== 'dashboard' && (
              <Link to={activeTab === 'tasks' ? '/create-task' : '#'} style={{ textDecoration: 'none' }}>
                <button className="btn-primary">
                  <i className="fas fa-plus"></i>
                  {activeTab === 'calendar' ? ' Nouvel événement' : ' Nouvelle tâche'}
                </button>
              </Link>
            )}
          </div>
        </header>

        {/* Contenu de page */}
        <div className="page-content">
          <Routes>
            <Route path="/dashboard" element={renderContent()} />
            <Route path="/tasks" element={renderContent()} />
            <Route path="/create-task" element={<CreateTask />} />
            <Route path="/calendar" element={renderContent()} />
            <Route path="/statistics" element={renderContent()} />
            <Route path="*" element={renderContent()} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

function getPageTitle(tab) {
  switch (tab) {
    case 'dashboard':
      return 'Tableau de bord'
    case 'tasks':
      return 'Gestion des tâches'
    case 'calendar':
      return 'Calendrier'
    case 'statistics':
      return 'Statistiques'
    default:
      return 'TaskFlow'
  }
}

export default App