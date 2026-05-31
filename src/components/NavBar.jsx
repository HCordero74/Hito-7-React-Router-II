import { Navbar, Container, Button, Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import { formatNumber } from "../utils/format";
import { useGlobal } from "../context/GlobalContext";
import { useContext } from "react"; // 1. Se importa useContext
import { UserContext } from "../context/UserContext"; // 2. Se importa el UserContext que se creó

const MiNavbar = () => {
  const { total } = useGlobal();

  // 3. Se consume el token y el método logout desde el UserContext
  const { token, logout } = useContext(UserContext);

  return (
    <Navbar bg="dark" variant="dark" className="px-3">
      <Container fluid>
        <Navbar.Brand as={Link} to="/">Pizzería Mamma Mia!</Navbar.Brand>
        
        <Nav className="me-auto">
          <Button as={Link} to="/" variant="outline-light" className="me-2">🏠 Home</Button>

          {/* El renderizado condicional se activa automáticamente según el estado global de token */}
          {token ? (
            <>
              <Button as={Link} to="/profile" variant="outline-light" className="me-2">🔓 Profile</Button>
              
              {/* 4. ASIGNACIÓN: Ejecutamos el método logout al hacer click */}
              <Button variant="outline-light" onClick={logout}>🔒 Logout</Button>
            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="outline-light" className="me-2">🔐 Login</Button>
              <Button as={Link} to="/register" variant="outline-light">🔐 Register</Button>
            </>
          )}
        </Nav>

        {/* Botón Total siempre visible */}
        <Button as={Link} to="/cart" variant="outline-info">🛒 Total: ${formatNumber(total)}</Button>
      </Container>
    </Navbar>
  );
};

export default MiNavbar;