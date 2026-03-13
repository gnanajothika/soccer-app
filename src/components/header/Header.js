import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import "./Header.css";

const Header = () => {
  const { user, myTeam, budget } = useContext(AuthContext);

  return (
    <header className="header">
      <p>User: {user?.name}</p>
      <p>Players Bought: {myTeam.length}</p>
      <p>Remaining Budget: ₹{budget.toLocaleString("en-IN")}</p>
    </header>
  );
};

export default Header;
