import { LucideIcon } from 'lucide-react';

export interface MenuItem {
  id: string;
  title: string;
  icon: LucideIcon;
  section?: string;
}

export interface NavigationSection {
  title?: string;
  items: MenuItem[];
}

export interface User {
  name: string;
  email: string;
  phone: string;
  bio?: string;
}

export type ViewState = 
  | 'home-carousel'
  | 'home-elegant'
  | 'home-location'
  | 'home-tabbed'
  | 'news'
  | 'add-property'
  | 'quick-add'
  | 'create-listing'
  | 'properties'
  | 'agents'
  | 'agencies'
  | 'requests'
  | 'favorites'
  | 'saved-searches'
  | 'crm'
  | 'settings'
  | 'contact'
  | 'property-detail'
  | 'search-page';