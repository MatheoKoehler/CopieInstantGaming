import "./CardIndex.css";
export default function CardIndex({ article }) {
	return (
		<div className="item">
			<a className="item-link" href="#">
				<img className="item-cover-img" src={`${article.image}`} alt={`cover ${article.nom}`} />
				<div className="item-discount">-{article.discount}%</div>
			</a>
			<div className="information">
				<h3 className="item-title">{article.nom}</h3>
				<p className="item-price">{article.prix}€</p>
			</div>
		</div>
	);
}
