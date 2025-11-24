// frontend/src/App.tsx
import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import './App.css';
import NewsDashboard from './pages/NewsDashboard';
import CreateNewsPage from './pages/CreateNewsPage';

const App: React.FC = () => {
  return (
    <div className="app-shell">
      {/* NAVBAR SUPERIOR */}
      <nav className="top-navbar">
        <div className="nav-brand">NEWS AI</div>
        <div className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Inicio
          </NavLink>

          <NavLink
            to="/mundo"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Mundo
          </NavLink>

          <NavLink
            to="/deportes"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Deportes
          </NavLink>

          <NavLink
            to="/tecnologia"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Tecnología
          </NavLink>

          <NavLink
            to="/crear"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Crear noticia
          </NavLink>
        </div>
      </nav>

      {/* CONTENIDO SEGÚN LA RUTA */}
      <Routes>
        <Route
          path="/"
          element={
            <NewsDashboard
              category="general"
              headerTitle="Portada"
              headerSubtitle="Todas las noticias generales."
            />
          }
        />

        <Route
          path="/mundo"
          element={
            <NewsDashboard
              category="mundo"
              headerTitle="Mundo"
              headerSubtitle="Noticias internacionales."
            />
          }
        />

        <Route
          path="/deportes"
          element={
            <NewsDashboard
              category="deportes"
              headerTitle="Deportes"
              headerSubtitle="Actualidad deportiva."
            />
          }
        />

        <Route
          path="/tecnologia"
          element={
            <NewsDashboard
              category="tecnologia"
              headerTitle="Tecnología"
              headerSubtitle="Innovación y tecnología."
            />
          }
        />

        <Route
          path="/crear"
          element={<CreateNewsPage />}
        />
      </Routes>
    </div>
  );
};

export default App;
