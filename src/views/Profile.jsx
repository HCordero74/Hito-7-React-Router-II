import React, { useContext } from 'react'; // 1. Importamos useContext
import { UserContext } from '../context/UserContext'; // 2. Importamos tu contexto de usuario

const Profile = () => {
  // 3. Traemos la función logout desde el contexto global
  const { logout } = useContext(UserContext);

  return (
    <div className="container my-5 p-5 border rounded shadow-sm bg-light" style={{ maxWidth: "500px" }}>
      <h2 className="mb-4 text-center">👤 Perfil del Usuario</h2>
      <div className="mb-3">
        <strong>Email:</strong> <span className="text-muted">hernan.cordero@ejemplo.com</span>
      </div>
      {/* 4. Ahora el onClick funcionará sin errores porque 'logout' ya está definido */}
      <button onClick={logout} className="btn btn-danger w-100 mt-3">
        Cerrar Sesión
      </button>
    </div>
  );
};

export default Profile;