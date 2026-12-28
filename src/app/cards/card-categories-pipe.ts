import { Pipe, PipeTransform } from '@angular/core';
import { Category } from './category';

@Pipe({
  name: 'cardCategories',
})
export class CardCategoriesPipe implements PipeTransform {
  transform(categoryPlace: string): string {
    let categoryName = categoryPlace;

    switch (categoryPlace) {
      // case 'all':
      //   categoryName = 'Все';
      //   break;
      case 'hotel':
        categoryName = 'Отель';
        break;
      case 'restaurant':
        categoryName = 'Ресторан';
        break;
      case 'entertainment':
        categoryName = 'Развлечения';
        break;
      case 'nature':
        categoryName = 'Природа';
        break;
      case 'culture':
        categoryName = 'Культура';
        break;
      case 'architecture':
        categoryName = 'Архитектура';
        break;
      case 'spa':
        categoryName = 'СПА и релакс';
        break;
        default:
          return 'Все'
    }
    return categoryName;
  }
}
