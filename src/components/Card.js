export default function Card({ title, subtitle, image, children, onClick }) {
  return (
    <div className="card" onClick={onClick} role={onClick ? "button" : undefined}>
      {image && <img src={image} alt={title} className="card-image" />}
      <div className="card-body">
        {title && <h3 className="card-title">{title}</h3>}
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}


