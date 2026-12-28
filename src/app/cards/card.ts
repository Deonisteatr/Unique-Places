import {Tag} from './tag';
import { CardPriceLevelPipe } from './card-price-level-pipe';

export type CardPriceLevel = 1 | 2 | 3 | 4;

export type Card = {
  id: number;
  imageUrl: string;
  name: string;
  category: string;
  city: string;
  country: string;
  rating: number;
  priceLevel: CardPriceLevel;
  tags?: Tag[];
  "badge": string | null,
  shortDescription: string;
  description: string;
  isPublished: boolean;
  favorites: boolean;
}
