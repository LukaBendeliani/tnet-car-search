import { IconType, StickerASAP, StickerCleanHistory, StickerIdeal } from "../components/icons";

export const fuelTypeNames: Record<number, string> = {
  1: 'ბენზინი',
  2: 'დიზელი',
  3: 'გაზი',
  4: 'ჰიბრიდი',
  5: 'ელექტრო',
  6: 'დატენვადი ჰიბრიდი',
  7: 'წყალბადი',
  8: 'ბუნებრივი გაზი',
};

export const gearTypeNames: Record<number, string> = {
  1: 'მექანიკა',
  2: 'ავტომატიკა',
  3: 'ტიპტრონიკი',
  4: 'ვარიატორი',
};

export const driveTypeNames: Record<number, string> = {
  1: 'წინა',
  2: 'უკანა',
  3: '4x4',
};

export const locationNames: Record<number, string> = {
  1: 'თბილისი',
  2: 'რუსთავი',
  3: 'ბათუმი',
  4: 'ქუთაისი',
  5: 'ფოთი',
  6: 'ზუგდიდი',
  7: 'გორი',
  8: 'თელავი',
  9: 'მარნეული',
  10: 'ახალციხე',
};

export const currencyById: Record<number, 'GEL' | 'USD'> = {
  1: 'GEL',
  2: 'USD',
};

export const stickerNames: Record<number, string> = {
  3: 'დაურტყმელი',
  5: 'სუფთა ისტორია',
  7: 'ახალი ჩამოყვანილი',
  11: 'ეკონომიური',
  17: 'შეუღებავი',
  19: 'ერთი მფლობელი',
  23: 'სასწრაფოდ',
  29: 'ევროპიდან',
  31: 'იდეალურ მდგომარეობაში',
  47: 'ამერიკიდან',
  53: 'იაპონიიდან',
  59: 'გარანტიით',
  61: 'კლასიკა',
  67: 'ცენტრის ავტომობილი',
  71: 'ცენტრის გარანტიით',
  73: 'ტოპ კომპლექტაციით',
  79: 'დაზიანებული',
};

export const stickerIcons: Record<number, IconType> = {
  // 3: 'დაურტყმელი',
  5: StickerCleanHistory,
  // 7: 'ახალი ჩამოყვანილი',
  // 11: 'ეკონომიური',
  // 17: 'შეუღებავი',
  // 19: 'ერთი მფლობელი',
  23: StickerASAP,
  // 29: 'ევროპიდან',
  31: StickerIdeal,
  // 47: 'ამერიკიდან',
  // 53: 'იაპონიიდან',
  // 59: 'გარანტიით',
  // 61: 'კლასიკა',
  // 67: 'ცენტრის ავტომობილი',
  // 71: 'ცენტრის გარანტიით',
  // 73: 'ტოპ კომპლექტაციით',
  // 79: 'დაზიანებული',
};
