import React from 'react';
import { Navbar, Nav, Container, Form } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { BsSun, BsMoon } from 'react-icons/bs';

const AppNavbar = ({ theme, toggleTheme }) => {
  return (
    <Navbar bg={theme} variant={theme} expand="lg" fixed="top" className="shadow-sm">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="fw-bold">
          FinanceDash 💸
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end>Dashboard</Nav.Link>
            <Nav.Link as={NavLink} to="/transactions">Transactions</Nav.Link>
            <Nav.Link as={NavLink} to="/budget">Budget</Nav.Link>
            <Nav.Link as={NavLink} to="/profile">Profile</Nav.Link>
          </Nav>
          <Form.Check
            type="switch"
            id="theme-switch"
            label={theme === 'light' ? <BsSun /> : <BsMoon />}
            checked={theme === 'dark'}
            onChange={toggleTheme}
            className="ms-auto"
          />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;