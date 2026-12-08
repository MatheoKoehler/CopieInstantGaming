import "./SiteHeader.css";

export default function SiteHeader() {
	return (
        <header className="header-container">
			<a className="logo-link" href="/index.html" title="Accueil">
				<img className="logo-ig" alt="Logo Instant Gaming" src="https://www.instant-gaming.com/themes/igv2/images/logos/logo-instant-gaming.svg" />
				<h1 className="header-title">Achetez vos jeux vidéo moins cher sur PC et consoles</h1>
			</a>
			<div className="menu">
				<nav className="secondary-menu">
					<a className="secondary-menu-link" href="https://www.instant-gaming.com/fr/tendances/"> Tendances </a>

					<a className="secondary-menu-link" href="https://www.instant-gaming.com/fr/precommandes/"> Précommandes </a>

					<a className="secondary-menu-link" href="https://www.instant-gaming.com/fr/prochaines-sorties/"> Prochaines sorties </a>

					<a className="secondary-menu-link" href="https://www.instant-gaming.com/fr/blog/"> Blog </a>

					<a className="secondary-menu-link" href="https://www.instant-gaming.com/fr/promos-du-jour/"> ⚡Promos du jour </a>
				</nav>

				<div className="menu">
					<nav className="platform-menu">
						<a className="platform-menu-link" href="#"> PC </a>

						<a className="platform-menu-link" href="#">PlayStation </a>

						<a className="platform-menu-link" href="#">XBOX </a>

						<a className="platform-menu-link" href="#">Nintendo </a>

						<div className="platform-menu-search" id="search-bar-app">
							<form id="ig-search-form" action="#" method="get">
								<div id="ig-search">
									<label for="ig-header-search-box-input" className="search-label"> Rechercher un jeu </label>
									<input id="ig-header-search-box-input" name="q" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="Minecraft, RPG, multijoueur..." haspopup="listbox" />
								</div>
							</form>
						</div>
					</nav>
				</div>
			</div>

			<div className="header-right">
				<div id="cart-app">
					<a className="header-right-link" href="#" title="Aller au panier"><i className="fa-solid fa-cart-shopping"></i></a>
				</div>

				<div>
					<a className="header-right-link" href="#" title="profile"><i className="fa-regular fa-circle-user"></i></a>
				</div>
				<div>
					<button className="header-right-link" id="toggle-theme" type="button" aria-label="Changer le thème"><i className="fa-regular fa-sun"></i></button>
				</div>
			</div>
		</header>
    );
}
