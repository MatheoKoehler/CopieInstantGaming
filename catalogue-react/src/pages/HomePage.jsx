import SiteHeader from "../components/layout/SiteHeader";
import HeroIndex from "../components/index/BannerIndex";
import MainIndex from "../components/index/MainIndex";


export default function HomePage() {

	return (
		<div>
			<SiteHeader />
			<HeroIndex />
			<MainIndex />
		</div>
	);
}
