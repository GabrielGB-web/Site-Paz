
export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  image: string;
  content: string;
}

export interface RuleCategory {
  title: string;
  icon: string;
  rules: string[];
}

export interface Coupon {
  code: string;
  discount: string;
  description: string;
  expiry: string;
}

export enum Page {
  Home = 'HOME',
  Rules = 'REGRAS',
  Store = 'LOJA',
  Info = 'INFO'
}
