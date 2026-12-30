import { loadSettings, saveSettings } from "@/services/storage";
import {
  addCardToSupabase,
  clearCollectionFromSupabase,
  fetchCollectionFromSupabase,
  removeCardFromSupabase,
} from "@/services/supabase";
import { CollectionContextType, PokeCard, SaveCard } from "@/types/card";
import React, { useContext, useEffect, useState } from "react";

export const CollectionContext = React.createContext<
  CollectionContextType | undefined
>(undefined);

export const CollectionProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [collection, setCollection] = useState<SaveCard[]>([]);
  const [currency, setCurrency] = useState<"EUR" | "USD">("EUR");
  const [loading, setLoading] = useState<boolean>(false);

  const addCard = async (card: PokeCard) => {
    const avgEuroSellPrice = card.cardmarket?.prices.averageSellPrice;
    const avgDollarSellPrice =
      card.tcgplayer?.prices?.holofoil?.market ??
      card.tcgplayer?.prices?.normal?.market; // Euro en Dollar zijn aparte markets

    const savedCard = await addCardToSupabase({
      card_id: card.id,
      name: card.name,
      image_url: card.images.small,
      price_eur: avgEuroSellPrice,
      price_usd: avgDollarSellPrice,
      set_name: card.set.name,
      card_number: card.number,
      rarity: card.rarity,
      supertype: card.supertype,
      hp: card.hp,
      types: card.types,
      cardmarket: card.cardmarket,
      releaseDate: card.set.releaseDate,
    });

    if (savedCard) {
      setCollection((cards) => [savedCard, ...cards]);
    }
  };

  const removeCard = async (id: string) => {
    const removedCard = await removeCardFromSupabase(id);
    if (removedCard) {
      setCollection((cards) => cards.filter((c) => c.id !== id));
    }
  };

  const toggleCurrency = async () => {
    const nextCurrency = currency === "EUR" ? "USD" : "EUR";
    setCurrency(nextCurrency);
    await saveSettings({ currency: nextCurrency });
  };

  const clearCollection = async () => {
    const success = await clearCollectionFromSupabase();
    if (success) {
      setCollection([]);
    }
  };

  useEffect(() => {
    let cancel = false;

    const loadData = async () => {
      setLoading(true);
      const settings = await loadSettings();
      const cards = await fetchCollectionFromSupabase();
      if (cancel) return;
      setCurrency(settings.currency);
      setCollection(cards);
      setLoading(false);
    };
    loadData();

    return () => {
      cancel = true;
    };
  }, []);

  return (
    <CollectionContext.Provider
      value={{
        collection,
        currency,
        loading,
        addCard,
        removeCard,
        clearCollection,
        toggleCurrency,
      }}
    >
      {children}
    </CollectionContext.Provider>
  );
};

export const useCollection = () => {
  const context = useContext(CollectionContext);
  if (!context) {
    throw new Error("Could not find collection");
  }
  return context;
};
