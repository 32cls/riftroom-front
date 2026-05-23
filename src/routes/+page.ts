import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ fetch, params }) => {
  const filters = {
    setId: "",
    color: "",
    cost: "",
    rarity: "",
    type: "Legend",
    textSearch: "",
    sortby: "",
    sortorder: "",
    page: 0,
    clear: "",
    usdprice: "",
    inCollection: "",
  };

  const res = await fetch(
    `https://proxy.corsfix.com/?https://api.dotgg.gg/cgfw/getcardsfiltered?game=riftbound&rq=${encodeURIComponent(JSON.stringify(filters))}`,
  );
  const items = await res.json();
  const legends = new Set(
    items.map((card) => card.name).filter((card) => !card.includes("(")),
  )
    .values()
    .map((uniqueCard) => ({
      value: uniqueCard.toLowerCase(),
      name: uniqueCard,
    }));
  return { legends };
};
