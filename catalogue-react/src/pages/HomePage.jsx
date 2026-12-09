import SiteHeader from "../components/layout/SiteHeader";
import HeroIndex from "../components/index/BannerIndex";
import MainIndex from "../components/index/MainIndex";
import { useState } from "react";
import useApi from "../hooks/useApi";

export default function HomePage() {
	const [categorie, setCategorie] = useState("all");
	const { data: jeux, loading: loadingJeux, error: errorJeux } = useApi("http://localhost:3001/jeux");
	const { data: categories, loading: loadingGenres, error: errorGenres } = useApi("http://localhost:3001/genres");


	const produitsVisibles = jeux.filter((jeu) => categorie === "all" || jeu.genre === categorie);

	const prixTotal = produitsVisibles.reduce((total, jeu) => total + jeu.prix, 0);
	return (
		<div>
			<SiteHeader />
			<HeroIndex />
			<MainIndex jeux={produitsVisibles} categories={categories} setCategorie={setCategorie} prixTotal={prixTotal} />
		</div>
	);
}
