import GameCard from "./GameCard";

const games = [
  { title: "Elden Ring", img: "/img/elden-ring.jpg", desc: "Un mundo abierto oscuro y desafiante." },
  { title: "Cyberpunk 2077", img: "/img/cyberpunk.jpg", desc: "Explora Night City en un futuro distópico." },
  { title: "The Legend of Zelda", img: "/img/zelda.jpg", desc: "Una aventura épica en Hyrule." },
];

export default function GamesList() {
  return (
    <section id="games" className="games-list">
      <h2>Juegos Destacados</h2>
      <div className="games-grid">
        {games.map((game, index) => (
          <GameCard key={index} {...game} />
        ))}
      </div>
    </section>
  );
}