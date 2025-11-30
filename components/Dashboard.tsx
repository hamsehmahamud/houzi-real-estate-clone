import React, { useState, useEffect, useMemo } from 'react';
import { ViewState, User } from '../types';
import { MapPin, Search, Heart, Bell, Menu, Bed, Bath, Maximize, ArrowRight, Building, DollarSign, Filter, ChevronDown, ArrowLeft, Share2, Phone, MessageCircle, MessageSquare, Calendar, Check, X, Store, FileText, Save, Users, Landmark, Settings, HelpCircle, Star, LogOut, Globe, Moon, Shield, ChevronRight, Mail, Lock, User as UserIcon, AlertCircle, Eye, EyeOff, Smartphone, Laptop, CarFront, LayoutGrid, Home, LayoutDashboard, Navigation, Plus, Camera, Image as ImageIcon, Layers, Zap, ZoomIn, ZoomOut, Compass } from 'lucide-react';
import { CATEGORIES, SPOTLIGHT_PRODUCTS, RECOMMENDED_PRODUCTS, LOCATIONS, NOTIFICATIONS, MAIN_SEARCH_CATEGORIES } from '../constants';
import { db } from '../lib/db';

interface DashboardProps {
    activeView: ViewState;
    onOpenSidebar: () => void;
    onNavigate: (view: ViewState) => void;
    user: User; // User must be present in Dashboard
}

// Property Interface
interface Property {
    id: number;
    title: string;
    price: string;
    location: string;
    specs: string;
    image: string;
    category: string;
}

interface PropertyCardProps {
    title: string;
    price: string;
    location: string;
    specs: string;
    image: string;
    compact?: boolean;
    onClick?: () => void;
    id?: number;
}

// Modern Property Card
const PropertyCard: React.FC<PropertyCardProps> = ({
    title,
    price,
    location,
    specs,
    image,
    compact = false,
    onClick
}) => (
    <div
        onClick={onClick}
        className="group bg-white rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_24px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden transition-all duration-300 h-full flex flex-col cursor-pointer"
    >
        <div className={`${compact ? 'h-24 md:h-36' : 'h-28 sm:h-48 md:h-56'} bg-gray-100 relative overflow-hidden`}>
            <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-1.5 py-0.5 rounded-md text-[10px] md:text-xs font-bold text-slate-900 border border-white/50 shadow-sm">
                {price}
            </div>
            <div className="absolute top-2 left-2">
                <button className="p-1.5 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white hover:text-red-500 transition-colors shadow-sm">
                    <Heart size={12} className="text-slate-400" />
                </button>
            </div>
        </div>
        <div className="p-2.5 md:p-4 flex flex-col flex-1">
            <div className="flex items-start justify-between mb-1.5">
                <h3 className={`text-xs md:text-base font-bold text-slate-800 line-clamp-1`}>{title}</h3>
            </div>

            <div className="flex items-center gap-1 mb-2 text-slate-500">
                <MapPin size={12} className="text-slate-400 shrink-0" />
                <span className="text-[10px] md:text-xs truncate">{location}</span>
            </div>

            <div className="mt-auto pt-2 border-t border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span className="text-[10px] md:text-xs font-medium text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded-md truncate max-w-[80px] md:max-w-none">{specs}</span>
                </div>
                <button className="bg-[#1E40AF] hover:bg-blue-700 text-white p-1 rounded-md md:rounded-lg transition-colors">
                    <ArrowRight size={12} />
                </button>
            </div>
        </div>
    </div>
);

// --- Sub Views ---

const NewAdView: React.FC<{ onBack: () => void; onSelect: (id: string) => void }> = ({ onBack, onSelect }) => (
    <div className="bg-white min-h-full">
        <header className="flex items-center justify-between px-4 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
            <button onClick={onBack} className="p-2 -ml-2 hover:bg-slate-50 rounded-full">
                <ArrowLeft size={20} className="text-slate-800" />
            </button>
            <h1 className="text-lg font-bold text-slate-900">New Ad</h1>
            <button onClick={onBack} className="text-sm font-semibold text-slate-500 hover:text-slate-800">
                Cancel
            </button>
        </header>

        <div className="p-6 max-w-lg mx-auto">
            <h2 className="text-sm font-bold text-slate-900 mb-3 text-center">Category selection by word</h2>
            <div className="bg-slate-50 rounded-xl p-3 flex items-center gap-3 mb-8 border border-gray-100">
                <input
                    type="text"
                    placeholder="Example: Iphone, Sandals, Toyota"
                    className="bg-transparent border-none outline-none text-sm w-full text-slate-800 placeholder:text-slate-400"
                />
                <Search size={18} className="text-slate-400" />
            </div>

            <h2 className="text-sm font-bold text-slate-900 mb-6 text-center">Step by step category selection</h2>

            <div className="grid grid-cols-3 gap-y-8 gap-x-4">
                {MAIN_SEARCH_CATEGORIES.map((cat) => (
                    <div
                        key={cat.id}
                        onClick={() => onSelect(cat.id)}
                        className="flex flex-col items-center gap-2 group cursor-pointer"
                    >
                        <div className={`w-20 h-20 rounded-full ${cat.bg} flex items-center justify-center mb-1 transition-transform group-hover:scale-105 shadow-sm border border-gray-100`}>
                            <cat.icon className={`w-8 h-8 ${cat.color}`} />
                        </div>
                        <span className="text-xs font-semibold text-slate-600 text-center">{cat.label}</span>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const CreateListingView: React.FC<{ category: string | null; onBack: () => void }> = ({ category, onBack }) => {
    // Determine title based on category
    const getTitle = () => {
        switch (category) {
            case 'property': return 'List Property';
            case 'vehicle': return 'Sell Vehicle';
            case 'buy-sell': return 'Sell Item';
            case 'services': return 'Offer Service';
            default: return 'New Listing';
        }
    };

    return (
        <div className="bg-[#F8FAFC] min-h-full pb-24">
            <header className="flex items-center justify-between px-4 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
                <button onClick={onBack} className="p-2 -ml-2 hover:bg-slate-50 rounded-full">
                    <ArrowLeft size={20} className="text-slate-800" />
                </button>
                <h1 className="text-lg font-bold text-slate-900">{getTitle()}</h1>
                <button className="text-sm font-bold text-[#1E40AF] hover:text-blue-700">
                    Post
                </button>
            </header>

            <div className="p-4 max-w-2xl mx-auto space-y-6">

                {/* Image Upload */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200 border-dashed flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-slate-50 transition-colors h-48">
                    <div className="w-12 h-12 bg-blue-50 text-[#1E40AF] rounded-full flex items-center justify-center">
                        <Camera size={24} />
                    </div>
                    <div className="text-center">
                        <span className="text-sm font-bold text-slate-800 block">Add Photos</span>
                        <span className="text-xs text-slate-400">Tap to upload images</span>
                    </div>
                </div>

                {/* Basic Info */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                    <h2 className="text-sm font-bold text-slate-900 mb-2">Basic Details</h2>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Title</label>
                        <input type="text" placeholder="e.g. Luxury Villa in Hodan" className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 text-sm font-semibold focus:border-[#1E40AF] outline-none transition-colors" />
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Price (USD)</label>
                        <input type="number" placeholder="0.00" className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 text-sm font-semibold focus:border-[#1E40AF] outline-none transition-colors" />
                    </div>

                    {category === 'property' && (
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase">Bedrooms</label>
                                <div className="flex bg-slate-50 border border-gray-200 rounded-xl overflow-hidden">
                                    <button className="flex-1 py-3 hover:bg-gray-100 border-r border-gray-200">-</button>
                                    <input type="text" placeholder="0" className="w-10 text-center bg-transparent outline-none text-sm font-bold" />
                                    <button className="flex-1 py-3 hover:bg-gray-100 border-l border-gray-200">+</button>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase">Bathrooms</label>
                                <div className="flex bg-slate-50 border border-gray-200 rounded-xl overflow-hidden">
                                    <button className="flex-1 py-3 hover:bg-gray-100 border-r border-gray-200">-</button>
                                    <input type="text" placeholder="0" className="w-10 text-center bg-transparent outline-none text-sm font-bold" />
                                    <button className="flex-1 py-3 hover:bg-gray-100 border-l border-gray-200">+</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Location */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                    <h2 className="text-sm font-bold text-slate-900 mb-2">Location</h2>
                    <div className="relative">
                        <MapPin size={18} className="absolute left-3 top-3.5 text-slate-400" />
                        <input type="text" placeholder="Select Location" className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 pl-10 text-sm font-semibold focus:border-[#1E40AF] outline-none transition-colors" />
                    </div>
                </div>

                {/* Description */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                    <h2 className="text-sm font-bold text-slate-900 mb-2">Description</h2>
                    <textarea
                        placeholder="Describe your property..."
                        className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 text-sm font-semibold focus:border-[#1E40AF] outline-none h-32 resize-none transition-colors"
                    />
                </div>
            </div>

            {/* Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 lg:hidden">
                <button className="w-full bg-[#1E40AF] text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-900/20 hover:bg-[#152e85]">
                    Post Ad
                </button>
            </div>
        </div>
    );
};

const SearchPageView: React.FC<{ onBack: () => void; onSelectCategory: (cat: string) => void }> = ({ onBack, onSelectCategory }) => (
    <div className="bg-white min-h-full">
        <header className="flex items-center justify-center px-4 py-4 sticky top-0 bg-white z-10">
            <h1 className="text-lg font-bold text-slate-900">Search</h1>
        </header>

        <div className="px-4 pb-4">
            <div className="bg-slate-50 rounded-xl px-4 py-3 flex items-center gap-3 border border-gray-100">
                <input
                    type="text"
                    placeholder="What are you looking for?"
                    className="bg-transparent border-none outline-none text-sm w-full text-slate-800 placeholder:text-slate-500"
                    autoFocus
                />
                <div className="h-4 w-[1px] bg-slate-300 mx-1"></div>
                <Search size={20} className="text-[#1E40AF]" />
            </div>
        </div>

        <div className="mt-2">
            {MAIN_SEARCH_CATEGORIES.map((cat, idx) => (
                <div
                    key={cat.id}
                    onClick={() => onSelectCategory(cat.id)}
                    className={`flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-slate-50 transition-colors ${idx !== MAIN_SEARCH_CATEGORIES.length - 1 ? 'border-b border-gray-50' : ''}`}
                >
                    <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-lg ${cat.bg} flex items-center justify-center`}>
                            <cat.icon className={`w-5 h-5 ${cat.color}`} />
                        </div>
                        <span className="font-bold text-sm text-slate-900">{cat.label}</span>
                    </div>
                    <span className="font-bold text-sm text-slate-800">({cat.count})</span>
                </div>
            ))}
        </div>
    </div>
);

const PropertyDetailView: React.FC<{ property: any; onBack: () => void; onNavigate: (view: ViewState) => void }> = ({ property, onBack, onNavigate }) => {
    const [isMapOpen, setIsMapOpen] = useState(false);
    const [mapMode, setMapMode] = useState<'street' | 'satellite'>('street');

    return (
        <div className="bg-[#F8FAFC] min-h-full pb-20">
            {/* Header */}
            <div className="relative h-64 md:h-80 lg:h-96">
                <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 z-10">
                    <button onClick={onBack} className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors">
                        <ArrowLeft size={20} />
                    </button>
                </div>

                <div className="absolute top-4 right-4 z-10 flex gap-3">
                    <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors">
                        <Share2 size={20} />
                    </button>
                    <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors">
                        <Heart size={20} />
                    </button>
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="bg-[#F97316] text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
                            {property.category === 'rent' ? 'For Rent' : 'For Sale'}
                        </span>
                        <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider flex items-center gap-1">
                            <Star size={10} className="fill-white" /> Featured
                        </span>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold mb-1">{property.title}</h1>
                    <div className="flex items-center gap-2 text-white/90 text-sm">
                        <MapPin size={14} />
                        {property.location}
                    </div>
                    <div className="mt-3 text-2xl font-bold text-white">{property.price}</div>
                </div>
            </div>

            <div className="px-4 py-6 space-y-6 max-w-5xl mx-auto">

                {/* Address Section */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-slate-800">Address</h2>
                        <button
                            onClick={() => setIsMapOpen(true)}
                            className="text-[#1E40AF] text-sm font-bold flex items-center gap-1 hover:underline cursor-pointer"
                        >
                            Open in Map <ChevronRight size={14} />
                        </button>
                    </div>

                    <p className="text-slate-600 text-sm font-medium mb-4">13801 S School St, Riverdale, IL 60827, USA</p>

                    <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-6">
                        <div>
                            <span className="text-slate-400 text-xs font-semibold block mb-1">City:</span>
                            <span className="text-slate-800 text-sm font-bold">Mogadishu</span>
                        </div>
                        <div>
                            <span className="text-slate-400 text-xs font-semibold block mb-1">Area:</span>
                            <span className="text-slate-800 text-sm font-bold">Hodan District</span>
                        </div>
                        <div>
                            <span className="text-slate-400 text-xs font-semibold block mb-1">State:</span>
                            <span className="text-slate-800 text-sm font-bold">Banadir</span>
                        </div>
                        <div>
                            <span className="text-slate-400 text-xs font-semibold block mb-1">Zip:</span>
                            <span className="text-slate-800 text-sm font-bold">00000</span>
                        </div>
                    </div>

                    {/* Map Preview (Inline) */}
                    <div
                        onClick={() => setIsMapOpen(true)}
                        className="h-36 bg-slate-100 rounded-xl overflow-hidden relative border border-gray-200 cursor-pointer group"
                    >
                        {/* Background Image simulating map */}
                        <img
                            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80"
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                            alt="Map Preview"
                        />

                        {/* Overlay Pulse */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <span className="relative flex h-8 w-8">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-8 w-8 bg-[#1E40AF] border-2 border-white items-center justify-center text-white">
                                    <MapPin size={16} />
                                </span>
                            </span>
                        </div>

                        <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg shadow-sm text-xs font-bold text-slate-800 border border-gray-200 group-hover:scale-105 transition-transform">
                            View Location
                        </div>
                    </div>
                </div>

                {/* Features Section */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold text-slate-800 mb-4">Features</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {[
                            { icon: Bed, label: "4 Bedrooms" },
                            { icon: Bath, label: "3 Bathrooms" },
                            { icon: Maximize, label: "2,500 Sq Ft" },
                            { icon: CarFront, label: "2 Garage" },
                            { icon: Home, label: "Built 2024" },
                            { icon: Shield, label: "Security" }
                        ].map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100">
                                <feature.icon size={16} className="text-[#1E40AF]" />
                                <span className="text-xs font-semibold">{feature.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Reviews Section */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-slate-800">Reviews</h2>
                        <div className="flex items-center gap-1">
                            <Star size={16} className="fill-[#F97316] text-[#F97316]" />
                            <Star size={16} className="fill-[#F97316] text-[#F97316]" />
                            <Star size={16} className="fill-[#F97316] text-[#F97316]" />
                            <Star size={16} className="fill-[#F97316] text-[#F97316]" />
                            <Star size={16} className="fill-[#F97316] text-[#F97316]" />
                            <span className="text-xs font-bold text-slate-500 ml-1">(5 out of 5)</span>
                        </div>
                    </div>

                    <div className="space-y-3">
                        {[
                            { user: "James Moshi", time: "7 months ago", rating: 5, text: "good", role: "Buyer" },
                            { user: "AG Distributor", time: "10 months ago", rating: 5, text: "hhhh", role: "Agent" }
                        ].map((review, idx) => (
                            <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-gray-100">
                                <div className="flex justify-between items-start mb-1">
                                    <div>
                                        <h4 className="font-bold text-sm text-slate-800">{review.user}</h4>
                                        <div className="flex gap-0.5 mt-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={10} className={`fill-[#F97316] text-[#F97316]`} />
                                            ))}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-[10px] text-slate-400 block">{review.time}</span>
                                        <span className="text-[10px] text-[#1E40AF] font-bold block">{review.role}</span>
                                    </div>
                                </div>
                                <p className="text-xs text-slate-600 font-medium mt-1">{review.text}</p>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                        <button className="text-[#1E40AF] text-xs font-bold hover:underline">Write a review</button>
                        <button className="text-[#1E40AF] text-xs font-bold hover:underline">View all</button>
                    </div>
                </div>

                {/* Related Properties */}
                <div>
                    <h2 className="text-lg font-bold text-slate-800 mb-4 px-1">Related Properties</h2>
                    <div className="flex overflow-x-auto pb-4 gap-4 hide-scrollbar snap-x">
                        {RECOMMENDED_PRODUCTS.slice(0, 4).map(item => (
                            <div key={item.id} className="min-w-[280px] w-[280px] snap-center">
                                <PropertyCard
                                    {...item}
                                    onClick={() => {
                                        // In a real app, this would set property to this item.
                                        // For now, we just scroll to top to simulate navigation
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Contact Actions Footer */}
                <div className="flex gap-3 pt-2">
                    <button className="flex-1 bg-white border border-gray-200 text-slate-800 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 shadow-sm">
                        <MessageCircle size={18} /> Chat
                    </button>
                    <button className="flex-1 bg-[#1E40AF] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#152e85] shadow-lg shadow-blue-900/20">
                        <Phone size={18} /> Call Agent
                    </button>
                </div>
            </div>

            {/* Modern Map Modal Overlay */}
            {isMapOpen && (
                <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="absolute inset-0 md:inset-4 md:rounded-3xl overflow-hidden bg-slate-900 shadow-2xl flex flex-col">

                        {/* Map Header */}
                        <div className="absolute top-0 left-0 right-0 p-4 z-20 bg-gradient-to-b from-black/80 to-transparent flex items-start justify-between">
                            <div className="flex flex-col">
                                <div className="bg-black/40 backdrop-blur-md border border-white/10 px-4 py-2 rounded-2xl text-white">
                                    <h3 className="font-bold text-sm md:text-base flex items-center gap-2">
                                        <MapPin size={16} className="text-[#F97316]" /> {property.location}
                                    </h3>
                                    <p className="text-[10px] md:text-xs text-white/70 mt-0.5 ml-6">
                                        2.0469° N, 45.3182° E • Precision Level: High
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsMapOpen(false)}
                                className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all hover:rotate-90"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Map View Toggle & Controls */}
                        <div className="absolute top-20 right-4 z-20 flex flex-col gap-3">
                            <button
                                onClick={() => setMapMode(mapMode === 'street' ? 'satellite' : 'street')}
                                className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white flex flex-col items-center justify-center hover:bg-[#1E40AF] hover:border-[#1E40AF] transition-all group"
                                title="Toggle View"
                            >
                                <Layers size={20} className={mapMode === 'street' ? 'text-white' : 'text-[#F97316]'} />
                                <span className="text-[8px] font-bold mt-1 group-hover:text-white">{mapMode === 'street' ? 'Map' : 'Sat'}</span>
                            </button>

                            <button className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white flex items-center justify-center hover:bg-white/20 transition-all">
                                <ZoomIn size={20} />
                            </button>
                            <button className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white flex items-center justify-center hover:bg-white/20 transition-all">
                                <ZoomOut size={20} />
                            </button>
                            <button className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white flex items-center justify-center hover:bg-white/20 transition-all">
                                <Navigation size={20} />
                            </button>
                        </div>

                        {/* Main Map Content */}
                        <div className="w-full h-full relative bg-slate-800">
                            {mapMode === 'street' ? (
                                // OpenStreetMap Embed - Street View (Mogadishu Center approximate)
                                <iframe
                                    width="100%"
                                    height="100%"
                                    frameBorder="0"
                                    scrolling="no"
                                    marginHeight={0}
                                    marginWidth={0}
                                    src="https://www.openstreetmap.org/export/embed.html?bbox=45.3082%2C2.0369%2C45.3282%2C2.0569&amp;layer=mapnik&amp;marker=2.0469%2C45.3182"
                                    className="w-full h-full filter brightness-90 contrast-110"
                                />
                            ) : (
                                // Simulated Satellite View (Static Image)
                                <div className="w-full h-full relative">
                                    <img
                                        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1600&q=80"
                                        className="w-full h-full object-cover scale-125"
                                        alt="Satellite View"
                                    />
                                    {/* Overlay Grid/HUD for '2025' feel */}
                                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

                                    {/* Simulated Marker on Satellite */}
                                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                                        <div className="relative">
                                            <div className="w-4 h-4 bg-[#F97316] rounded-full animate-ping absolute inset-0"></div>
                                            <div className="w-4 h-4 bg-[#F97316] rounded-full border-2 border-white relative z-10 shadow-lg"></div>
                                        </div>
                                        <div className="mt-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md border border-white/20">
                                            Target Acquired
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const SettingsView: React.FC<{ onBack: () => void; user: User }> = ({ onBack, user }) => {
    const [pushNotifications, setPushNotifications] = useState(true);
    const [darkMode, setDarkMode] = useState(false);
    const [activeSetting, setActiveSetting] = useState<'main' | 'profile' | 'security' | 'notifications' | 'language' | 'terms' | 'privacy'>('main');

    const renderHeader = (title: string, backAction: () => void) => (
        <header className="flex items-center gap-3 px-4 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
            <button onClick={backAction} className="p-2 -ml-2 hover:bg-slate-50 rounded-full">
                <ArrowLeft size={20} className="text-slate-800" />
            </button>
            <h1 className="text-lg font-bold text-slate-900">{title}</h1>
        </header>
    );

    // ... Sub-pages for settings ...
    if (activeSetting === 'profile') {
        return (
            <div className="bg-white min-h-full">
                {renderHeader('Edit Profile', () => setActiveSetting('main'))}
                <div className="p-6 space-y-6 max-w-lg mx-auto">
                    <div className="flex flex-col items-center mb-6">
                        <div className="w-24 h-24 bg-[#1E40AF] rounded-full flex items-center justify-center text-white text-3xl font-bold mb-3 border-4 border-slate-50 relative">
                            {user.name.charAt(0).toUpperCase()}
                            <button className="absolute bottom-0 right-0 bg-slate-900 text-white p-1.5 rounded-full border-2 border-white">
                                <Store size={14} />
                            </button>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                            <input type="text" defaultValue={user.name} className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 text-sm font-semibold focus:border-[#1E40AF] outline-none" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase">Email</label>
                            <input type="email" defaultValue={user.email} className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 text-sm font-semibold focus:border-[#1E40AF] outline-none" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase">Phone</label>
                            <input type="tel" defaultValue={user.phone} className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 text-sm font-semibold focus:border-[#1E40AF] outline-none" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase">Bio</label>
                            <textarea className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 text-sm font-semibold focus:border-[#1E40AF] outline-none h-24" defaultValue={user.bio || ""} />
                        </div>
                    </div>
                    <button className="w-full bg-[#1E40AF] text-white py-3 rounded-xl font-bold hover:bg-[#152e85]">Save Changes</button>
                </div>
            </div>
        );
    }

    // Default Main Settings View
    return (
        <div className="bg-[#F8FAFC] min-h-full pb-6">
            <header className="flex items-center px-4 py-4 border-b border-gray-100 sticky top-0 bg-white z-10 lg:hidden">
                <h1 className="text-lg font-bold text-slate-900">Settings</h1>
            </header>

            <div className="max-w-2xl mx-auto p-4 space-y-6">
                {/* Profile Card */}
                <div className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border border-gray-100">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-[#1E40AF] rounded-full flex items-center justify-center text-white text-xl font-bold">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h2 className="font-bold text-slate-900">{user.name}</h2>
                            <p className="text-sm text-slate-500">{user.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setActiveSetting('profile')}
                        className="bg-slate-50 hover:bg-slate-100 text-slate-700 px-4 py-2 rounded-lg text-xs font-bold transition-colors border border-gray-200"
                    >
                        Edit
                    </button>
                </div>

                {/* Preferences */}
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                    <div className="px-5 py-3 border-b border-gray-50 bg-slate-50/50">
                        <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Preferences</span>
                    </div>
                    <div className="divide-y divide-gray-50">
                        <div className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Bell size={18} /></div>
                                <span className="font-medium text-slate-700 text-sm">Push Notifications</span>
                            </div>
                            <button
                                onClick={() => setPushNotifications(!pushNotifications)}
                                className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${pushNotifications ? 'bg-[#1E40AF]' : 'bg-gray-300'}`}
                            >
                                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${pushNotifications ? 'translate-x-5' : 'translate-x-0'}`} />
                            </button>
                        </div>
                        <div className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Moon size={18} /></div>
                                <span className="font-medium text-slate-700 text-sm">Dark Mode</span>
                            </div>
                            <button
                                onClick={() => setDarkMode(!darkMode)}
                                className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${darkMode ? 'bg-[#1E40AF]' : 'bg-gray-300'}`}
                            >
                                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${darkMode ? 'translate-x-5' : 'translate-x-0'}`} />
                            </button>
                        </div>
                        <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group text-left">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><Globe size={18} /></div>
                                <span className="font-medium text-slate-700 text-sm">Language</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-slate-400 font-medium">English</span>
                                <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500" />
                            </div>
                        </button>
                    </div>
                </div>

                {/* Security */}
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                    <div className="px-5 py-3 border-b border-gray-50 bg-slate-50/50">
                        <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Security</span>
                    </div>
                    <div className="divide-y divide-gray-50">
                        <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group text-left">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-green-50 text-green-600 rounded-lg"><Lock size={18} /></div>
                                <span className="font-medium text-slate-700 text-sm">Change Password</span>
                            </div>
                            <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500" />
                        </button>
                        <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group text-left">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-red-50 text-red-600 rounded-lg"><Shield size={18} /></div>
                                <span className="font-medium text-slate-700 text-sm">Two-Factor Authentication</span>
                            </div>
                            <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500" />
                        </button>
                    </div>
                </div>

                {/* Legal & Logout */}
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                    <div className="divide-y divide-gray-50">
                        <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group text-left">
                            <span className="font-medium text-slate-600 text-sm ml-2">Terms of Service</span>
                            <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500" />
                        </button>
                        <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group text-left">
                            <span className="font-medium text-slate-600 text-sm ml-2">Privacy Policy</span>
                            <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500" />
                        </button>
                        <button
                            onClick={() => {
                                db.logout();
                                window.location.reload();
                            }}
                            className="w-full p-4 flex items-center gap-3 hover:bg-red-50 transition-colors text-red-600 group text-left"
                        >
                            <div className="p-2 bg-red-50 group-hover:bg-red-100 rounded-lg transition-colors"><LogOut size={18} /></div>
                            <span className="font-bold text-sm">Log Out</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SupportView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    return (
        <div className="bg-[#F8FAFC] min-h-full pb-6">
            <header className="flex items-center px-4 py-4 border-b border-gray-100 sticky top-0 bg-white z-10 lg:hidden">
                <h1 className="text-lg font-bold text-slate-900">Support</h1>
            </header>

            <div className="max-w-2xl mx-auto p-4 space-y-6">
                {/* Hero */}
                <div className="text-center py-6">
                    <div className="w-16 h-16 bg-blue-100 text-[#1E40AF] rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <HelpCircle size={32} />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">How can we help you?</h2>
                    <p className="text-sm text-slate-500 mt-2">Our team is available 24/7 to assist you.</p>
                </div>

                {/* Contact Options */}
                <div className="grid grid-cols-3 gap-3">
                    <button className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 hover:border-[#1E40AF] transition-colors group">
                        <Phone size={24} className="text-slate-400 group-hover:text-[#1E40AF]" />
                        <span className="text-xs font-bold text-slate-700">Call Us</span>
                    </button>
                    <button className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 hover:border-[#1E40AF] transition-colors group">
                        <Mail size={24} className="text-slate-400 group-hover:text-[#1E40AF]" />
                        <span className="text-xs font-bold text-slate-700">Email</span>
                    </button>
                    <button className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 hover:border-[#1E40AF] transition-colors group">
                        <MessageSquare size={24} className="text-slate-400 group-hover:text-[#1E40AF]" />
                        <span className="text-xs font-bold text-slate-700">Live Chat</span>
                    </button>
                </div>

                {/* FAQ */}
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                    <div className="px-5 py-3 border-b border-gray-50 bg-slate-50/50">
                        <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Frequently Asked Questions</span>
                    </div>
                    <div className="divide-y divide-gray-50">
                        {["How do I list a property?", "Is the service free?", "How to contact an agent?", "Resetting my password"].map((q, i) => (
                            <button key={i} className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors text-left group">
                                <span className="font-medium text-slate-700 text-sm">{q}</span>
                                <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Message Form */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <h3 className="font-bold text-slate-900 mb-4 text-sm">Send us a message</h3>
                    <div className="space-y-3">
                        <input type="text" placeholder="Subject" className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 text-sm font-semibold focus:border-[#1E40AF] outline-none" />
                        <textarea placeholder="Describe your issue..." className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 text-sm font-semibold focus:border-[#1E40AF] outline-none h-24" />
                        <button className="w-full bg-[#1E40AF] text-white py-3 rounded-xl font-bold hover:bg-[#152e85]">Send Message</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const GenericPage: React.FC<{ title: string }> = ({ title }) => (
    <div className="p-6">
        <header className="flex items-center mb-6 lg:hidden">
            <h1 className="text-xl font-bold text-slate-900">{title}</h1>
        </header>
        <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <AlertCircle size={32} />
            </div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">{title}</h2>
            <p className="text-slate-500">This feature is currently under development.</p>
        </div>
    </div>
);

// --- Main Dashboard ---

export const Dashboard: React.FC<DashboardProps> = ({ activeView, onOpenSidebar, onNavigate, user }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
    const [isLocationOpen, setIsLocationOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
    const [creationCategory, setCreationCategory] = useState<string | null>(null);

    // Filter Logic
    const filteredProperties = useMemo(() => {
        let props = [...SPOTLIGHT_PRODUCTS, ...RECOMMENDED_PRODUCTS];
        if (selectedCategory) {
            props = props.filter(p => p.category === selectedCategory);
        }
        if (selectedLocation) {
            // Simplified check: if location string contains the selection
            props = props.filter(p => p.location.toLowerCase().includes(selectedLocation.split(',')[0].toLowerCase()));
        }
        if (searchQuery) {
            const lowerQ = searchQuery.toLowerCase();
            props = props.filter(p =>
                p.title.toLowerCase().includes(lowerQ) ||
                p.location.toLowerCase().includes(lowerQ) ||
                p.category.includes(lowerQ)
            );
        }
        return props;
    }, [searchQuery, selectedCategory, selectedLocation]);

    // Handle Property Click
    const handlePropertyClick = (property: any) => {
        setSelectedProperty(property);
        onNavigate('property-detail');
    };

    // --- Views Renders ---

    if (activeView === 'property-detail' && selectedProperty) {
        return (
            <PropertyDetailView
                property={selectedProperty}
                onBack={() => onNavigate('home-location')}
                onNavigate={onNavigate}
            />
        );
    }

    if (activeView === 'add-property') {
        return (
            <NewAdView
                onBack={() => onNavigate('home-location')}
                onSelect={(id) => {
                    setCreationCategory(id);
                    onNavigate('create-listing');
                }}
            />
        );
    }

    if (activeView === 'create-listing') {
        return <CreateListingView category={creationCategory} onBack={() => onNavigate('add-property')} />;
    }

    if (activeView === 'search-page') {
        return (
            <SearchPageView
                onBack={() => onNavigate('home-location')}
                onSelectCategory={(catId) => {
                    setSelectedCategory(catId);
                    onNavigate('properties');
                }}
            />
        );
    }

    if (activeView === 'settings') {
        return <SettingsView onBack={() => onNavigate('home-location')} user={user} />;
    }

    if (activeView === 'contact') {
        return <SupportView onBack={() => onNavigate('home-location')} />;
    }

    if (activeView === 'properties') {
        return (
            <div className="pb-20">
                <header className="bg-white border-b border-gray-100 p-4 sticky top-0 z-20">
                    <div className="flex items-center gap-3 mb-3">
                        <button onClick={() => onNavigate('home-location')}><ArrowLeft size={20} /></button>
                        <h1 className="text-lg font-bold text-slate-900">
                            {selectedCategory ? CATEGORIES.find(c => c.id === selectedCategory)?.label : 'All Properties'}
                        </h1>
                    </div>
                    {/* Search Bar in Properties View */}
                    <div className="flex gap-2">
                        <div className="flex-1 bg-slate-50 rounded-xl flex items-center px-3 border border-gray-200">
                            <Search size={18} className="text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="bg-transparent border-none outline-none text-sm p-2 w-full"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <button className="bg-slate-50 p-2 rounded-xl border border-gray-200 text-slate-600">
                            <Filter size={20} />
                        </button>
                    </div>
                </header>
                <div className="p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {filteredProperties.length > 0 ? (
                        filteredProperties.map((item) => (
                            <PropertyCard
                                key={item.id}
                                {...item}
                                onClick={() => handlePropertyClick(item)}
                            />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-10 text-slate-500">
                            No properties found matching your criteria.
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // Generic Pages
    const simpleViews = ['agents', 'agencies', 'requests', 'favorites', 'saved-searches'];
    if (simpleViews.includes(activeView)) {
        const titles: Record<string, string> = {
            'agents': 'Find Agents',
            'agencies': 'Agencies',
            'requests': 'My Requests',
            'favorites': 'Saved Homes',
            'saved-searches': 'Saved Searches'
        };
        const title = titles[activeView] || 'Page';
        return <GenericPage title={title} />;
    }

    // --- Home View (Dashboard) ---

    return (
        <div className="pb-24">
            {/* Header */}
            <header className="bg-white sticky top-0 z-20 px-4 py-3 md:px-6 md:py-4 flex items-center justify-between shadow-sm border-b border-gray-100">
                <div className="flex items-center gap-3">
                    {/* NO Hamburger Menu on Mobile - Hidden as requested */}
                    {/* Desktop logo handled by sidebar, but mobile layout needs context. 
                However, prompt said to remove 'Menu' button. 
                App.tsx has the logo in header. Here we just put Location.
            */}
                    <div className="flex flex-col relative">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Location</span>
                        <button
                            onClick={() => setIsLocationOpen(!isLocationOpen)}
                            className="flex items-center gap-1 font-extrabold text-slate-800 text-sm md:text-base hover:text-[#1E40AF] transition-colors"
                        >
                            {selectedLocation ? selectedLocation.split(',')[0] : 'Mogadishu'} <ChevronDown size={14} className={`transform transition-transform ${isLocationOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {/* Location Dropdown */}
                        {isLocationOpen && (
                            <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-30">
                                {LOCATIONS.map((loc) => (
                                    <button
                                        key={loc}
                                        onClick={() => {
                                            setSelectedLocation(loc);
                                            setIsLocationOpen(false);
                                        }}
                                        className="w-full text-left px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#1E40AF]"
                                    >
                                        {loc}
                                    </button>
                                ))}
                                <button
                                    onClick={() => {
                                        setSelectedLocation(null);
                                        setIsLocationOpen(false);
                                    }}
                                    className="w-full text-left px-4 py-2 text-sm font-bold text-red-500 hover:bg-red-50"
                                >
                                    Clear Filter
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="relative">
                    <button
                        onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                        className="p-2 text-slate-600 hover:bg-slate-50 rounded-full relative transition-colors"
                    >
                        <Bell size={22} />
                        <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                    </button>

                    {/* Notifications Dropdown */}
                    {isNotificationsOpen && (
                        <div className="absolute top-full right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-30">
                            <div className="px-4 py-2 border-b border-gray-50 flex justify-between items-center">
                                <span className="font-bold text-sm text-slate-900">Notifications</span>
                                <span className="text-[10px] font-bold text-[#1E40AF] cursor-pointer">Mark all read</span>
                            </div>
                            <div className="max-h-64 overflow-y-auto">
                                {NOTIFICATIONS.map(notif => (
                                    <div key={notif.id} className={`px-4 py-3 hover:bg-slate-50 border-b border-gray-50 last:border-0 ${!notif.read ? 'bg-blue-50/30' : ''}`}>
                                        <div className="flex justify-between items-start mb-1">
                                            <span className={`text-xs font-bold ${!notif.read ? 'text-slate-900' : 'text-slate-600'}`}>{notif.title}</span>
                                            <span className="text-[10px] text-slate-400">{notif.time}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 line-clamp-2">{notif.message}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </header>

            {/* Search Bar */}
            <div className="px-4 py-4 md:px-6">
                <div
                    onClick={() => onNavigate('search-page')}
                    className="bg-white rounded-2xl shadow-sm border border-gray-200 p-1 flex items-center cursor-pointer"
                >
                    <div className="p-2.5 bg-[#F8FAFC] rounded-xl text-slate-400 ml-1">
                        <Search size={20} />
                    </div>
                    <div className="ml-3 flex-1">
                        <span className="block text-sm font-bold text-slate-400">Search properties, areas...</span>
                    </div>
                    <button className="p-2.5 bg-[#F8FAFC] hover:bg-slate-100 rounded-xl text-slate-600 mr-1 border border-gray-200">
                        <Filter size={20} />
                    </button>
                </div>
            </div>

            {/* Categories */}
            <div className="px-4 md:px-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-slate-900">Categories</h2>
                    <button className="text-xs font-bold text-[#1E40AF] hover:text-blue-700">See All</button>
                </div>
                <div className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-8 gap-3">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => {
                                setSelectedCategory(cat.id);
                                onNavigate('properties');
                            }}
                            className="flex flex-col items-center gap-2 group"
                        >
                            <div className="w-14 h-14 md:w-16 md:h-16 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-[#1E40AF] group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-900/20 transition-all duration-300">
                                <cat.icon size={24} strokeWidth={1.5} />
                            </div>
                            <span className="text-[11px] font-medium text-slate-600 group-hover:text-slate-900 transition-colors text-center w-full truncate">
                                {cat.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Spotlight Section */}
            <div className="px-4 md:px-6 mb-8">
                <div className="flex items-center gap-2 mb-4">
                    <Star size={18} className="text-[#F97316] fill-[#F97316]" />
                    <h2 className="text-lg font-extrabold text-slate-900">Spotlight</h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {SPOTLIGHT_PRODUCTS.map((item) => (
                        <PropertyCard
                            key={item.id}
                            {...item}
                            onClick={() => handlePropertyClick(item)}
                        />
                    ))}
                </div>
            </div>

            {/* Recommended Section */}
            <div className="px-4 md:px-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-slate-900">Recommended</h2>
                    <button className="text-xs font-bold text-[#1E40AF] hover:text-blue-700">View All</button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {RECOMMENDED_PRODUCTS.map((item) => (
                        <PropertyCard
                            key={item.id}
                            {...item}
                            compact={true}
                            onClick={() => handlePropertyClick(item)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};