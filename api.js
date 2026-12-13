/* Tiny client for the static API.  <script src="https://jackandmax2024.github.io/api.js"></script>
   Then:  await Api.random("jokes")  |  await Api.get("colors","neon-purple")  |  await Api.search("tips","css") */
const Api = (() => {
  const BASE = "https://jackandmax2024.github.io/api/v1";
  const cache = {};
  const json = async (path) => {
    if (cache[path]) return cache[path];
    const r = await fetch(`${BASE}/${path}`);
    if (!r.ok) throw new Error(`API ${r.status}: ${path}`);
    return (cache[path] = await r.json());
  };
  const list = async (name) => (await json(`${name}.json`)).data;
  return {
    BASE,
    index: () => json("index.json"),
    status: () => json("status.json"),
    collections: async () => Object.keys((await json("index.json")).collections),
    list,
    get: (name, id) => json(`${name}/${id}.json`),
    random: async (name) => { const d = await list(name); return d[Math.floor(Math.random() * d.length)]; },
    search: async (name, q) => { q = q.toLowerCase(); return (await list(name)).filter(x => JSON.stringify(x).toLowerCase().includes(q)); },
    filter: async (name, fn) => (await list(name)).filter(fn),
    where: async (name, key, value) => (await list(name)).filter(x => x[key] === value || (Array.isArray(x[key]) && x[key].includes(value))),
    pick: async (name, n = 3) => { const d = [...await list(name)]; d.sort(() => Math.random() - .5); return d.slice(0, n); }
  };
})();
if (typeof module !== "undefined") module.exports = Api;
