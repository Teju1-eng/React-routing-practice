// src/Components/MyNavbar.jsx
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import { Link } from "react-router-dom";
import "../index.css"; // make sure your CSS is imported

function MyNavbar() {
  return (
    <Navbar
      bg="dark"
      variant="dark"
      expand="md"
      className="custom-navbar"
    >
      <Container>
        <Navbar.Brand as={Link} to="/">My Website</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/users">Users</Nav.Link>
            <Nav.Link as={Link} to="/functional">Functional</Nav.Link>
            <Nav.Link as={Link} to="/classes">Classes</Nav.Link>
            <Nav.Link as={Link} to="/presentational">Presentational</Nav.Link>
            <Nav.Link as={Link} to="/welcome">Welcome</Nav.Link>
            <Nav.Link as={Link} to="/clickex">Click Example</Nav.Link>
            <Nav.Link as={Link} to="/counter">Counter</Nav.Link>
            <Nav.Link as={Link} to="/togglemsg">Toggle Msg</Nav.Link>
            <Nav.Link as={Link} to="/students">Students</Nav.Link>
            <Nav.Link as={Link} to="/teacher">Teacher</Nav.Link>
            <Nav.Link as={Link} to="/form">Form</Nav.Link>
            <Nav.Link as={Link} to="/crendering">Conditional Rendering</Nav.Link>
            <Nav.Link as={Link} to="/user">User</Nav.Link>
            <Nav.Link as={Link} to="/arrays1">Arrays1</Nav.Link>
            <Nav.Link as={Link} to="/arrays2">Arrays2</Nav.Link>
            <Nav.Link as={Link} to="/arrays3">Arrays3</Nav.Link>
            <Nav.Link as={Link} to="/arrays4">Arrays4</Nav.Link>
            <Nav.Link as={Link} to="/fragment">Fragment</Nav.Link>
            <Nav.Link as={Link} to="/Cols">Cols</Nav.Link>
            <Nav.Link as={Link} to="/ChildToParent">ChildToParent</Nav.Link>
            <Nav.Link as={Link} to="/Parent">Parent</Nav.Link>
            <Nav.Link as={Link} to="/Child">Child</Nav.Link>
            <Nav.Link as={Link} to="/PureC">PureC</Nav.Link>
            <Nav.Link as={Link} to="/purecp">PureCP</Nav.Link>
            <Nav.Link as={Link} to="/memor">MemoR</Nav.Link>
            <Nav.Link as={Link} to="/reff">Reff</Nav.Link>
            <Nav.Link as={Link} to="/useReff1">useReff1</Nav.Link>
            <Nav.Link as={Link} to="/ForwardReff">ForwardReff</Nav.Link>
            <Nav.Link as={Link} to="/ForwardChild">ForwardChild</Nav.Link>
            <Nav.Link as={Link} to="/ControlledC">ControlledC</Nav.Link>
            <Nav.Link as={Link} to="/ControlledC1">ControlledC1</Nav.Link>
            <Nav.Link as={Link} to="/UncontrolledC">UncontrolledC</Nav.Link>
            <Nav.Link as={Link} to="/UncontrolledC1">UncontrolledC1</Nav.Link>
            <Nav.Link as={Link} to="/HOCEx">HOCEx</Nav.Link>
            <Nav.Link as={Link} to="/Routing">Routing</Nav.Link>
            <Nav.Link as={Link} to="/PageNF">PageNF</Nav.Link>
            <Nav.Link as={Link} to="/DynamicR">DynamicR</Nav.Link>
            <Nav.Link as={Link} to="/APIs">APIs</Nav.Link>
            <Nav.Link as={Link} to="/API2">API2</Nav.Link>
            <Nav.Link as={Link} to="/Previous">Previous</Nav.Link>
            <Nav.Link as={Link} to="/PreviousPs">PreviousPs</Nav.Link>
            <Nav.Link as={Link} to="/PreviousChild">PreviousChild</Nav.Link>
            <Nav.Link to="/App">Context API</Nav.Link>
            {/* <Nav.Link as={Link} to="/UpdateButton">UpdateButton</Nav.Link>
            <Nav.Link as={Link} to="/Main">Main</Nav.Link>
            <Nav.Link as={Link} to="/CommonContext">CommonContext</Nav.Link> */}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;
