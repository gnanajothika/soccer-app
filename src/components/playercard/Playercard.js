import "./Playercard.css";

const Playercard = ({ player, onBuy, disabled }) => (
  <div className="card">
    <img src={player.image} alt={player.name} />
    <h3>{player.name}</h3>
    <p>Rating: {player.rating}</p>
    <p>Price: ₹{player.price.toLocaleString("en-IN")}</p>
    <p>Role: {player.role}</p>
    <button onClick={() => onBuy(player)} disabled={disabled}>
      Buy Now
    </button>
  </div>
);

export default Playercard;
