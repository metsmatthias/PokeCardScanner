import { PokeCard, Root } from "@/types/card";

export const searchCards = async (
  query: string,
  number?: string,
): Promise<PokeCard[]> => {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];
  try {
    const namePart = cleanQuery.includes(" ") //spatie is naam geeft error normaal, dit zet het tussen aanhalingstekens
      ? `name:"${cleanQuery}"`
      : `name:${cleanQuery}*`;

    const apiQuery = number //als er een nummer is gelezen wordt beide naam en nummer gezocht
      ? `${namePart} number:${number}`
      : namePart;

    const URL = `https://api.pokemontcg.io/v2/cards?q=${encodeURIComponent(apiQuery)}&pageSize=20`; // zorgt dat pika ook pikachu vind
    const response = await fetch(URL);
    if (!response.ok) {
      if (response.status >= 500) {
        throw new Error(
          "The Pokémon TCG API is temporarily overloaded. Please try again in a moment.",
        );
      }
      throw new Error(`API error: ${response.status}`);
    }
    const json: Root = await response.json();
    return json.data;
  } catch (error) {
    console.error("Error searching cards:", error);
    throw error;
  }
};

export const getCardById = async (id: string): Promise<PokeCard | null> => {
  try {
    const URL = `https://api.pokemontcg.io/v2/cards/${id}`; //* zorgt dat pika ook pikachu vind
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    const json: { data: PokeCard } = await response.json();
    return json.data;
  } catch (error) {
    console.error("Error searching card by id:", error);
    return null;
  }
};

export const searchCardByNumber = async (
  number: string,
  total?: string,
): Promise<PokeCard[]> => {
  try {
    const query = total
      ? `number:${number} set.printedTotal:${total}`
      : `number:${number}`;
    const URL = `https://api.pokemontcg.io/v2/cards?q=${encodeURIComponent(query)}&pageSize=10`;
    const response = await fetch(URL);
    if (!response.ok) throw new Error(`API error: ${response.status}`);
    const json: Root = await response.json();
    return json.data;
  } catch (error) {
    console.error("Error searching card by number:", error);
    return [];
  }
};
