import axios from "axios";

const api = axios.create({
	baseURL: "http://localhost:8000/api",
});

export async function listByFirstLetter(resource, letter) {
	const l = (letter || "").toString().charAt(0).toLowerCase();
	const { data } = await api.get(`/${resource}`);
	return Array.isArray(data)
		? data.filter((item) => (item.name || "").toLowerCase().startsWith(l))
		: [];
}

export async function searchByName(resource, name) {
	const q = (name || "").toString().toLowerCase();
	const { data } = await api.get(`/${resource}`);
	return Array.isArray(data)
		? data.filter((item) => (item.name || "").toLowerCase().includes(q))
		: [];
}

export async function lookupById(resource, id) {
	const { data } = await api.get(`/${resource}/${id}`);
	return data;
}

export async function lookupFullDetailsById(resource, id) {
	// Alias for clarity; if backend supports expansions, adjust here centrally
	const { data } = await api.get(`/${resource}/${id}`);
	return data;
}

export async function lookupRandom(resource) {
	// If backend has /random, prefer that; otherwise random from list
	try {
		const { data } = await api.get(`/${resource}/random`);
		return data;
	} catch (_) {
		const { data } = await api.get(`/${resource}`);
		if (!Array.isArray(data) || data.length === 0) return null;
		const idx = Math.floor(Math.random() * data.length);
		return data[idx];
	}
}

// ======== Monster To Hunt operations ========

export async function getMonstersToHunt() {
	const { data } = await api.get("/monsterToHunt");
	return data;
}

export async function addMonsterToHunt(monsterData) {
	const { data } = await api.post("/monsterToHunt", monsterData);
	return data;
}

export async function deleteMonsterToHunt(id) {
	const { data } = await api.delete(`/monsterToHunt/${id}`);
	return data;
}

export default {
	listByFirstLetter,
	searchByName,
	lookupById,
	lookupFullDetailsById,
	lookupRandom,
	getMonstersToHunt,
	addMonsterToHunt,
	deleteMonsterToHunt,
};


