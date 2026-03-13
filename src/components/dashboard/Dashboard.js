import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import Playercard from "../playercard/Playercard";
import Header from "../header/Header";
import "./Dashboard.css";

const Dashboard = () => {
  const { players, budget, setBudget, setPlayers, myTeam, setMyTeam } =
    useContext(AuthContext);

  const handleBuy = (player) => {
    if (player.price > budget) return;
    setBudget(budget - player.price);
    setMyTeam([...myTeam, player]);
    setPlayers(players.filter((p) => p.id !== player.id));
  };

  return (
    <div>
      <Header />
      <div className="dashboard-container">
        <div className="available-players">
          <h2>Available Players</h2>
          <div className="card-grid">
            {players.map((p) => (
              <Playercard
                key={p.id}
                player={p}
                onBuy={handleBuy}
                disabled={p.price > budget}
              />
            ))}
          </div>
        </div>
        <div className="my-team">
          <h3>My Team</h3>
          <h5>List of purchased players:{myTeam.length}</h5>
          {myTeam.length === 0 ? (
            <p>No players bought yet.</p>
          ) : (
            <ul>
              {myTeam.map((p, idx) => (
                <li key={idx}>
                  {p.name} - {p.role}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
