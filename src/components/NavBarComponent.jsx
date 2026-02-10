import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';
import CartWidget from './CartWidget.jsx';
import { NavLink } from 'react-bootstrap';

function NavBarComponent() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img
            src="/LogoTiendaRelojes.png"
            alt="Logo Tienda"
            className="nav-logo"
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">

            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>

            <NavDropdown title="Productos" id="basic-nav-dropdown">
              <NavDropdown.Item as={Link} to="/category/nuevos">
                Nuevos
              </NavDropdown.Item>

              <NavDropdown.Divider />

              <NavDropdown.Item as={Link} to="/category/mas-vendidos">
                Más Vendidos
              </NavDropdown.Item>

              <NavDropdown.Divider />

              <NavDropdown.Item as={Link} to="/category/hombre">
                Hombre
              </NavDropdown.Item>

              <NavDropdown.Divider />

              <NavDropdown.Item as={Link} to="/category/mujer">
                Mujer
              </NavDropdown.Item>
            </NavDropdown>

          </Nav>
          <NavLink as={Link} to="/cart"><CartWidget /></NavLink>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBarComponent;