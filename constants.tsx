
import {
  Home,
  Star,
  MapPin,
  Layout,
  FileText,
  Store,
  CheckSquare,
  Building2,
  Users,
  Landmark,
  PenTool,
  Heart,
  Save,
  LayoutDashboard,
  Settings,
  HelpCircle,
  Key,
  Briefcase,
  Trees,
  Hotel,
  Search,
  Tag,
  LayoutGrid,
  CarFront,
  User
} from 'lucide-react';
import { NavigationSection } from './types';

export const MENU_STRUCTURE: NavigationSection[] = [
  {
    title: 'DISCOVER',
    items: [
      { id: 'home-location', title: 'Explore Map', icon: MapPin },
      { id: 'properties', title: 'All Properties', icon: Building2 },
      { id: 'home-carousel', title: 'Featured', icon: Star },
    ],
  },
  {
    title: 'MANAGE',
    items: [
      { id: 'add-property', title: 'List Property', icon: Store },
      { id: 'requests', title: 'My Requests', icon: FileText },
      { id: 'favorites', title: 'Saved Homes', icon: Heart },
      { id: 'saved-searches', title: 'Saved Searches', icon: Save },
    ],
  },
  {
    title: 'SERVICES',
    items: [
      { id: 'agents', title: 'Find Agents', icon: Users },
      { id: 'agencies', title: 'Agencies', icon: Landmark },
    ],
  },
  {
    title: 'SETTINGS',
    items: [
      { id: 'settings', title: 'Settings', icon: Settings },
      { id: 'contact', title: 'Support', icon: HelpCircle },
    ],
  },
];

export const CATEGORIES = [
  { id: 'house', label: 'Houses', icon: Home },
  { id: 'apartment', label: 'Apartments', icon: Building2 },
  { id: 'villa', label: 'Villas', icon: Hotel },
  { id: 'land', label: 'Land', icon: Trees },
  { id: 'office', label: 'Office', icon: Briefcase },
  { id: 'rent', label: 'For Rent', icon: Key },
  { id: 'sale', label: 'For Sale', icon: Tag },
  { id: 'new', label: 'New Projects', icon: Star },
];

export const MAIN_SEARCH_CATEGORIES = [
  { id: 'buy-sell', label: 'Buy & Sell', count: 4345, icon: LayoutGrid, color: 'text-purple-600', bg: 'bg-purple-50' },
  { id: 'vehicle', label: 'Vehicle', count: 3, icon: CarFront, color: 'text-slate-800', bg: 'bg-slate-100' },
  { id: 'property', label: 'Property', count: 2, icon: Home, color: 'text-amber-700', bg: 'bg-amber-50' },
  { id: 'services', label: 'Services', count: 2, icon: User, color: 'text-purple-600', bg: 'bg-purple-50' },
];

export const LOCATIONS = [
  "Mogadishu, Somalia",
  "Hargeisa, Somaliland",
  "Garowe, Puntland",
  "Kismayo, Jubaland",
  "Baidoa, South West",
  "Bosaso, Puntland"
];

export const NOTIFICATIONS = [
  { id: 1, title: "New Offer Received", message: "You have a new offer on Luxury Villa.", time: "2m ago", read: false },
  { id: 2, title: "Price Drop Alert", message: "The apartment in Hodan dropped by $50.", time: "1h ago", read: false },
  { id: 3, title: "Tour Confirmed", message: "Your viewing for tomorrow is confirmed.", time: "3h ago", read: true },
  { id: 4, title: "System Update", message: "Maintenance scheduled for tonight.", time: "1d ago", read: true },
];

export const SPOTLIGHT_PRODUCTS = [
  {
    id: 1,
    title: "Luxury Oceanfront Villa",
    price: "$850,000",
    location: "Mogadishu, Lido Beach",
    specs: "5 Beds • 4 Baths",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=400&q=80",
    category: 'villa'
  },
  {
    id: 2,
    title: "Modern City Apartment",
    price: "$1,200/mo",
    location: "Downtown, Km4",
    specs: "2 Beds • 2 Baths",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80",
    category: 'apartment'
  },
  {
    id: 3,
    title: "Commercial Office Space",
    price: "$2,500/mo",
    location: "Business District",
    specs: "1500 Sqft",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80",
    category: 'office'
  },
  {
    id: 4,
    title: "Family Home with Garden",
    price: "$145,000",
    location: "Wadajir District",
    specs: "4 Beds • 3 Baths",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?auto=format&fit=crop&w=400&q=80",
    category: 'house'
  }
];

export const RECOMMENDED_PRODUCTS = [
  {
    id: 101,
    title: "Contemporary Penthouse",
    price: "$2,800/mo",
    location: "Marina Heights",
    specs: "3 Beds • 3 Baths",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80",
    category: 'apartment'
  },
  {
    id: 102,
    title: "Minimalist Studio",
    price: "$600/mo",
    location: "Hodan Area",
    specs: "1 Bed • 1 Bath",
    image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=400&q=80",
    category: 'apartment'
  },
  {
    id: 103,
    title: "Large Residential Plot",
    price: "$45,000",
    location: "Deynile Expansion",
    specs: "40x60m Land",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80",
    category: 'land'
  },
  {
    id: 104,
    title: "Beachside Bungalow",
    price: "$220,000",
    location: "Jazeera Beach",
    specs: "3 Beds • 2 Baths",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=400&q=80",
    category: 'house'
  },
  {
    id: 105,
    title: "Executive Villa Complex",
    price: "$1,200,000",
    location: "Darul Salam",
    specs: "7 Beds • 8 Baths",
    image: "https://images.unsplash.com/photo-1600596542815-60c37c6525fa?auto=format&fit=crop&w=400&q=80",
    category: 'villa'
  },
  {
    id: 106,
    title: "Renovated Townhouse",
    price: "$95,000",
    location: "Waberi District",
    specs: "3 Beds • 2 Baths",
    image: "https://images.unsplash.com/photo-1576941089067-2de3c901e126?auto=format&fit=crop&w=400&q=80",
    category: 'house'
  }
];

export const BRAND_COLORS = {
  primary: '#1E40AF', 
  secondary: '#F97316',
  bgLight: '#F8FAFC',
  textDark: '#0F172A'
};
