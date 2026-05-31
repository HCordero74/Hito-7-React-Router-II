import React, { useState, useContext } from "react"; // 1. Importamos useContext
import { UserContext } from "../context/UserContext"; // 2. Importamos tu contexto
import { useNavigate } from "react-router-dom"; // 3. Importamos useNavigate para la redirección

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // 4. Consumimos setToken desde el UserContext y traemos el manejador de rutas
  const { setToken } = useContext(UserContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      alert("Todos los campos son obligatorios.");
      return;
    }
    if (password.length < 6) {
      alert("La contraseña debe tener más de 6 caracteres");
      return;
    } else {
      console.log("Estoy enviando el registro");
      
      // 5. ¡AQUÍ CONECTAMOS LA LÓGICA CON TU CONTEXTO GLOBAL!
      // Cambiamos el token simulado a true para que el Navbar reaccione de inmediato
      setToken(true); 
      
      alert("¡Inicio de sesión exitoso!");
      
      // Limpiamos los estados locales existentes
      setEmail("");
      setPassword("");
      
      // 6. Redirigimos automáticamente al home para completar la experiencia de usuario
      navigate("/"); 
    }
  };

  return (
    <div className="contenedor-registro">
        <form
        className="loginForm"
        onSubmit={(e) => {
            handleSubmit(e);
        }}
        >
        <h2 className="text-center">Iniciar Sesión</h2>

        <label htmlFor="email" className="form-label-dark">Ingrese su correo electrónico:</label>
        
        <input
            type="email" placeholder="ejemplo@email.com" className="form-input"
            value={email}
            onChange={(e) => {
            setEmail(e.target.value);
            }}
        />

        
        <label htmlFor="password" className="form-label-dark">Ingrese su contraseña:</label>
        
        <input
            type="password" placeholder="******" className="form-input"
            value={password}
            onChange={(e) => {
            setPassword(e.target.value);
            }}
        />

        <br />
        <button type="submit" className="btn btn-primary w-100">Iniciar sesión</button>
        </form>
    </div>
  );
}