import "./FilterIndex.css";

export default function FilterIndex({ categories, onCategorieChange, categorie }) {
	return (
		<div className="filter">
			<label className="filter-label" htmlFor="categorie">
				Catégorie
			</label>
			<select className="filter-select" id="categorie" onChange={(e) => onCategorieChange(e.target.value)} value={categorie}>
				<option className="filter-option" value="all">
					Tous
				</option>
				{categories.map((category) => (
					<option className="filter-option" key={category.value} value={category.value}>
						{category.label}
					</option>
				))}
			</select>
		</div>
	);
}
