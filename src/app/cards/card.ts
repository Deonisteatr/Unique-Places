import {Tag} from './tag';

export type Card = {
  id: number;
  imageUrl: string;
  name: string;
  category: string;
  city: string;
  country: string;
  rating: number;
  priceLevel: string;
  tags?: Tag[];
  "badge": string | null,
  shortDescription: string;
  description: string;
  isPublished: boolean;
  favorites: boolean;
}
