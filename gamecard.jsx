export default function GameCard({ title, img, desc }) {
  return (
    <div className="game-card">
      <img src={img} alt={title} />
      <h3>{title}</h3>
      <p>{desc}</p>
      <button className="btn-secondary">Ver más</button>
    </div>
  );
}