import SiteHeader from "../components/layout/SiteHeader";
import HeroIndex from "../components/index/BannerIndex";
import MainIndex from "../components/index/MainIndex";
import { useState } from "react";
import jeux from "../data/produits";


export default function HomePage() {


	const [categorie, setCategorie] = useState("all");
	const produitsVisibles = jeux.filter((jeu) => categorie === "all" || jeu.genre === categorie);

	const prixTotal = produitsVisibles.reduce((total, jeu) => total + jeu.prix, 0);
	return (
		<div>
			<SiteHeader />
			<HeroIndex />
			<MainIndex jeux={produitsVisibles} categorie={categorie} setCategorie={setCategorie} prixTotal={prixTotal} />
		</div>
	);
}
