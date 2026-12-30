export interface Root {
  data: PokeCard[];
  page: number;
  pageSize: number;
  count: number;
  totalCount: number;
}

export interface PokeCard {
  id: string;
  name: string;
  supertype: string;
  subtypes: string[];
  hp?: string;
  types?: string[];
  evolvesFrom?: string;
  attacks?: Attack[];
  weaknesses?: Weakness[];
  resistances?: Resistance[];
  retreatCost?: string[];
  convertedRetreatCost?: number;
  set: Set;
  number: string;
  artist?: string;
  rarity?: string;
  flavorText?: string;
  nationalPokedexNumbers?: number[];
  legalities?: Legalities;
  images: CardImages;
  tcgplayer?: Tcgplayer;
  cardmarket?: Cardmarket;
  evolvesTo?: string[];
  level?: string;
  abilities?: Ability[];
  rules?: string[];
  regulationMark?: string;
}

export interface Attack {
  name: string;
  cost: string[];
  convertedEnergyCost: number;
  damage: string;
  text: string;
}

export interface Weakness {
  type: string;
  value: string;
}

export interface Resistance {
  type: string;
  value: string;
}

export interface Set {
  id: string;
  name: string;
  series: string;
  printedTotal: number;
  total: number;
  legalities: Legalities;
  ptcgoCode?: string;
  releaseDate: string;
  updatedAt: string;
  images: Images;
}

export interface Legalities {
  unlimited: string;
  expanded?: string;
}

export interface Images {
  symbol: string;
  logo: string;
}

export interface CardImages {
  small: string;
  large: string;
}

export interface Tcgplayer {
  url: string;
  updatedAt: string;
  prices?: Prices;
}

export interface Prices {
  holofoil?: PriceDetail;
  reverseHolofoil?: PriceDetail;
  normal?: PriceDetail;
  "1stEditionHolofoil"?: PriceDetail;
  unlimitedHolofoil?: PriceDetail;
}

export interface PriceDetail {
  low: number;
  mid: number;
  high: number;
  market: number;
  directLow?: number;
}

export interface Cardmarket {
  url: string;
  updatedAt: string;
  prices: CardmarketPrices;
}

export interface CardmarketPrices {
  averageSellPrice: number;
  lowPrice: number;
  trendPrice: number;
  germanProLow: number;
  suggestedPrice: number;
  reverseHoloSell: number;
  reverseHoloLow: number;
  reverseHoloTrend: number;
  lowPriceExPlus: number;
  avg1: number;
  avg7: number;
  avg30: number;
  reverseHoloAvg1: number;
  reverseHoloAvg7: number;
  reverseHoloAvg30: number;
}

export interface Ability {
  name: string;
  text: string;
  type: string;
}

export interface SaveCard {
  id: string;
  card_id: string; //api id is string: bv. "base1-4"
  name: string;
  image_url: string;
  price_eur?: number;
  price_usd?: number;
  set_name?: string;
  card_number?: string;
  rarity?: string;
  supertype?: string;
  hp?: string;
  types?: string[];
  releaseDate?: string;
  created_at?: string;
  cardmarket?: Cardmarket;
}

export interface UserSettings {
  currency: "EUR" | "USD";
}

export interface CollectionContextType {
  collection: SaveCard[];
  currency: "EUR" | "USD";
  loading: boolean;
  addCard: (card: PokeCard) => Promise<void>;
  removeCard: (id: string) => Promise<void>;
  clearCollection: () => Promise<void>;
  toggleCurrency: () => Promise<void>;
}
