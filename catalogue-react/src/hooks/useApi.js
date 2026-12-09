import { useState, useEffect } from "react";

const useApi = (url) => {
	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();
		setLoading(true);
		setError("");

		async function charger() {
			try {
				const reponse = await fetch(url, { signal: controller.signal });
				if (!reponse.ok) throw new Error("HTTP " + reponse.status);
				const json = await reponse.json();
				if (!controller.signal.aborted) setData(json);
			} catch (e) {
				if (!controller.signal.aborted) setError(e.message);
			} finally {
				if (!controller.signal.aborted) setLoading(false);
			}
		}
		charger();
		return () => controller.abort();
	}, [url]);
    return { data, loading, error };
};

export default useApi;
