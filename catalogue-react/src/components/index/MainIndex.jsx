import "./MainIndex.css";
import FilterIndex from "./FilterIndex";

import categories from "../../data/categorie";
import CardIndex from "./CardIndex";


export default function MainIndex({ jeux, categorie, setCategorie, prixTotal }) {
	
	return (
		<section className="product-trending">
			<div className="headline">
				<a className="title-more" href="#">
					<h2>Tendances</h2>
					<i className="fa-solid fa-angle-right"></i>
				</a>

				<FilterIndex categories={categories} onCategorieChange={(value) => setCategorie(value)} />
				
			</div>

			<div id="list-trending-items" className="listing-items">
                {jeux.map((article) => (
                    <CardIndex key={article.index} article={article} />
                ))}
            </div>
            <div className="total-price">
                <p>Prix total : {prixTotal} €</p>
            </div>
		</section>
	);
}
