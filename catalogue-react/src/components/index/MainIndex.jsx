import "./MainIndex.css";

import CardIndex from "./CardIndex";
import jeux from "../../data/produits";

export default function MainIndex() {
	
	return (
		<section className="product-trending">
			<div className="headline">
				<a className="title-more" href="#">
					<h2>Tendances</h2>
					<i className="fa-solid fa-angle-right"></i>
				</a>

				<select id="categorie">
					<option value="all">Tous</option>
					<option value="tour par tour">Tour par tour</option>
					<option value="action">Action</option>
				</select>
			</div>

			<div id="list-trending-items" className="listing-items">
                {jeux.map((article) => (
                    <CardIndex key={article.index} article={article} />
                ))}
            </div>
		</section>
	);
}
