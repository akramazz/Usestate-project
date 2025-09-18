export default function MovieCard({ title, description, posterUrl, rating }) {
  return (
    <div className="card">
      <img src={posterUrl} alt={title} width="150" />
      <h3>{title}</h3>
      <p>{description}</p>
      <p>⭐ {rating}/5</p>
    </div>
  );
}
