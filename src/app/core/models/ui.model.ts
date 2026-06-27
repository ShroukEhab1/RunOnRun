export interface BreadcrumbItem {
  label: string;
  route?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  avatar: string;
  date: string;
  rating: number;
}

export interface CategoryCard {
  title: string;
  image: string;
  route: string;
}

export interface NavLink {
  label: string;
  route: string;
}

export interface FooterLinkGroup {
  title: string;
  links: { label: string; route: string }[];
}
