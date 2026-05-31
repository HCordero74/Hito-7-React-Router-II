import React, { useState, useContext } from "react"; // 1. Se importa el useContext
import { UserContext } from "../context/UserContext"; // 2. Se importaa el contexto de usuario
import { useNavigate } from "react-router-dom"; // 3. Se importa useNavigate para redirigir

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordC, setPasswordC] = useState(""); // Campo para confirmar contraseña

  // 4. El setToken se consume y se trae el manejador de navegación
  const { setToken } = useContext(UserContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Las validaciones necesarias para los campos de registro
    if (!email.trim() || !password.trim() || !passwordC.trim()) {
      alert("Todos los campos son obligatorios.");
      return;
    }
    if (password.length < 6) {
      alert("La contraseña debe tener más de 6 caracteres");
      return;
    }
    if (password !== passwordC) {
      alert("Las contraseñas no coinciden");
      return;
    }

    // Se conecta el contexto
    console.log("Estoy enviando el registro");
    
    // 5. Se cambia el token global a true para iniciar sesión inmediatamente
    setToken(true); 
    
    alert("¡Registro exitoso e inicio de sesión automático!");

    // Limpieza de los campos del formulario
    setEmail("");
    setPassword("");
    setPasswordC("");

    // 6. Se redirecciona al usuario a la página de inicio de forma reactiva
    navigate("/"); 
  };

  return (
    <div className="contenedor-registro">
      <form className="loginForm" onSubmit={handleSubmit}>
        <h2 className="text-center">Crear Registro</h2>

        <label className="form-label-dark">Email:</label>
        <input
          type="email"
          placeholder="ejemplo@email.com"
          className="form-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="form-label-dark">Password:</label>
        <input
          type="password"
          placeholder="******"
          className="form-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label className="form-label-dark">Confirmar password:</label>
        <input
          type="password"
          placeholder="******"
          className="form-input"
          value={passwordC}
          onChange={(e) => setPasswordC(e.target.value)}
        />

        <br />
        <button type="submit" className="btn btn-primary w-100 mt-3">
          Registrarme
        </button>
      </form>
    </div>
  );
}