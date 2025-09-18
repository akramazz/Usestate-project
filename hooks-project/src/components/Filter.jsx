export default function Filter({ setTitleFilter, setRateFilter }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Filtrer par titre"
        onChange={(e) => setTitleFilter(e.target.value)}
      />
      <input
        type="number"
        min="1"
        max="5"
        placeholder="Note minimale"
        onChange={(e) => setRateFilter(Number(e.target.value))}
      />
    </div>
  );
}
