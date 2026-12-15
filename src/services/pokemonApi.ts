import { PokeCard, Root } from "@/types/card";

export const searchCards = async(query: string): Promise<PokeCard[]> => {
    if (!query.trim()) {
        return [];
    }

    try {
        const URL = `https://api.pokemontcg.io/v2/cards?q=name:"${encodeURIComponent(query)}"*&pageSize=20` //* zorgt dat pika ook pikachu vind
        const response = await fetch(URL);
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        const json: Root = await response.json();
        return json.data;
    } catch (error) {
        console.error("Error searching cards:", error);
        return [];
    }
    
}

export const getCardById = async(id: string): Promise<PokeCard | null> => {
    try {
        const URL = `https://api.pokemontcg.io/v2/cards/${id}` //* zorgt dat pika ook pikachu vind
        const response = await fetch(URL);
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        const json: {data: PokeCard} = await response.json();
        return json.data;
    } catch (error) {
        console.error("Error searching cards:", error);
        return null;
    }
}