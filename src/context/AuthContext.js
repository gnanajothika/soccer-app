import Messi from "../assets/Messi.png";
import Xavi from "../assets/Xavi.png";
import Davidsilva from "../assets/Davidsilva.png";
import Neymar from "../assets/Neymar.png";
import Willian from "../assets/Willian.png";
import Tonikroos from "../assets/Tonikroos.png";
import Oscar from "../assets/Oscar.png";
import Ronaldo from "../assets/Ronaldo.png";
import Robert from "../assets/Robert.png";
import Paulinho from "../assets/Paulinho.png";
import Manuelneuer from "../assets/Manuelneuer.png";
import { createContext, useState, useEffect } from "react";
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [budget, setBudget] = useState(0);
  const [players, setPlayers] = useState([]);
  const [myTeam, setMyTeam] = useState([]);

  useEffect(() => {
    setPlayers([
      {
        id: 1,
        name: "Messi",
        rating: 10,
        price: 500000000,
        role: "Forward",
        image: Messi,
      },
      {
        id: 2,
        name: "Xavi",
        rating: 5,
        price: 900000,
        role: "Goalkeeper",
        image: Xavi,
      },
      {
        id: 3,
        name: "David Silva",
        rating: 9,
        price: 90000000,
        role: "Midfielder",
        image: Davidsilva,
      },
      {
        id: 4,
        name: "Neymar",
        rating: 10,
        price: 500000000,
        role: "Forward",
        image: Neymar,
      },
      {
        id: 5,
        name: "Willian",
        rating: 7,
        price: 70000000,
        role: "Defender",
        image: Willian,
      },
      {
        id: 6,
        name: "Toni Kroos",
        rating: 8,
        price: 80000000,
        role: "Midfielder",
        image: Tonikroos,
      },
      {
        id: 7,
        name: "Oscar",
        rating: 9,
        price: 100000000,
        role: "Defender",
        image: Oscar,
      },
      {
        id: 8,
        name: "Ronaldo",
        rating: 10,
        price: 500000000,
        role: "Forward",
        image: Ronaldo,
      },
      {
        id: 9,
        name: "Robert",
        rating: 5,
        price: 900000,
        role: "Midfielder",
        image: Robert,
      },
      {
        id: 10,
        name: "Paulinho",
        rating: 7.5,
        price: 7000000,
        role: "Defender",
        image: Paulinho,
      },
      {
        id: 11,
        name: "Manuel Neuer",
        rating: 8.5,
        price: 8000000,
        role: "Defender",
        image: Manuelneuer,
      },
    ]);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        budget,
        setBudget,
        players,
        setPlayers,
        myTeam,
        setMyTeam,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
