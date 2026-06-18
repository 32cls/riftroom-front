import type { PageLoad } from "./$types";

export type Card = {
  name: string;
  image: string;
};

export const load: PageLoad = async ({ fetch }) => {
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
  const uniqueNames = new Set<string>(
    items
      .map((card: Card) => card.name)
      .filter((name: String) => !name.includes("(")),
  );
  const legends = Array.from(uniqueNames).map((uniqueCard: string) => {
    const card = items.find((c: Card) => c.name === uniqueCard)!;
    return {
      name: uniqueCard,
      image: card.image,
    };
  });
  return { legends };
};
