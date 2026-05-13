import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import UserList from './pages/UserList';
import UserForm from './pages/UserForm';

function App() {
  const linkStyle = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${isActive
      ? 'bg-blue-500 text-white shadow-lg'
      : 'text-gray-300 hover:text-white hover:bg-gray-700'
    }`;

  return (
    <BrowserRouter>
      <nav className="bg-gray-900 p-4 flex justify-center gap-6 shadow-2xl sticky top-0 z-50">
        <NavLink to="/" className={linkStyle}>Inicio</NavLink>
        <NavLink to="/users" className={linkStyle}>Usuarios</NavLink>
        <NavLink to="/create" className={linkStyle}>Registro</NavLink>
      </nav>

      <main className="container mx-auto mt-10 px-4 mb-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/create" element={<UserForm />} />
          <Route path="*" element={<h1 className="text-center text-2xl font-bold">404: Not Found</h1>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;