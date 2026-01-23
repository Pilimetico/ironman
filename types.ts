export interface PackageItem {
  id: string;
  title: string;
  nights: number;
  description: string;
  features: string[];
  notIncluded: string[];
  priceFrom: string;
  isRecommended?: boolean;
  idealFor: string;
  headerImage: string;
  imagePosition?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FormData {
  name: string;
  email: string;
  country: string;
  package: string;
  hasBike: string;
  comments: string;
}