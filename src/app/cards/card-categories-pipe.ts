import { Pipe, PipeTransform } from '@angular/core';

type CategoryForm = 'singular' | 'plural';

@Pipe({
  name: 'cardCategories',
  standalone: true,
})
export class CardCategoriesPipe implements PipeTransform {
  private readonly map: Record<string, { singular: string; plural: string }> = {
    all: { singular: '', plural: 'Все' },
    hotel: { singular: 'Отель', plural: 'Отели' },
    restaurant: { singular: 'Ресторан', plural: 'Рестораны' },
    entertainment: { singular: 'Развлечения', plural: 'Развлечения' },
    nature: { singular: 'Природа', plural: 'Природа' },
    culture: { singular: 'Культура', plural: 'Культура' },
    architecture: { singular: 'Архитектура', plural: 'Архитектура' },
    spa: { singular: 'СПА и релакс', plural: 'СПА и релакс' },
  };

  transform(
    categoryPlace: string,
    form: CategoryForm = 'singular'
  ): string {
    const entry = this.map[categoryPlace];
    if (!entry) {
      return categoryPlace;
    }
    return entry[form];
  }
}
