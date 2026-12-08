import { NavLink, Route, Routes } from 'react-router-dom';
import TaskPage from './pages/TaskPage';
import AboutPage from './pages/AboutPage';

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="container header__inner">
          <span className="header__logo">Todo.list</span>
          <nav className="nav">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `nav__link ${isActive ? 'nav__link--active' : ''}`
              }
            >
              Задачи
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `nav__link ${isActive ? 'nav__link--active' : ''}`
              }
            >
              О приложении
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <Routes>
            <Route path="/" element={<TaskPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;