import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/create">Novo Usuário</Link>
    </nav>
  );
}

export default Navbar;
