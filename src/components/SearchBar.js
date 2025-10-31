export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="searchbar">
      <input
        className="input"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}


