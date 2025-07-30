import React, { useState } from 'react';
import { Heart, Music, Film, Coffee, Palette, MapPin, Star } from 'lucide-react';

interface PreferenceCategory {
  id: string;
  name: string;
  icon: any;
  items: string[];
  selectedItems: string[];
}

export const PreferencesPanel: React.FC = () => {
  const [categories, setCategories] = useState<PreferenceCategory[]>([
    {
      id: 'entertainment',
      name: 'Entertainment',
      icon: Film,
      items: ['Streaming Shows', 'Independent Films', 'Documentaries', 'Comedy Specials', 'Anime', 'Reality TV'],
      selectedItems: ['Streaming Shows', 'Independent Films'],
    },
    {
      id: 'music',
      name: 'Music',
      icon: Music,
      items: ['Pop', 'Rock', 'Hip-Hop', 'Electronic', 'Jazz', 'Classical', 'Indie', 'Folk'],
      selectedItems: ['Electronic', 'Indie'],
    },
    {
      id: 'food',
      name: 'Food & Dining',
      icon: Coffee,
      items: ['Fine Dining', 'Street Food', 'Vegan', 'Asian Cuisine', 'Mediterranean', 'Craft Cocktails'],
      selectedItems: ['Asian Cuisine', 'Craft Cocktails'],
    },
    {
      id: 'lifestyle',
      name: 'Lifestyle',
      icon: Heart,
      items: ['Wellness', 'Fitness', 'Travel', 'Photography', 'Reading', 'Gaming', 'Fashion'],
      selectedItems: ['Wellness', 'Travel', 'Photography'],
    },
  ]);

  const togglePreference = (categoryId: string, item: string) => {
    setCategories(prev => prev.map(category => {
      if (category.id === categoryId) {
        const isSelected = category.selectedItems.includes(item);
        return {
          ...category,
          selectedItems: isSelected 
            ? category.selectedItems.filter(selected => selected !== item)
            : [...category.selectedItems, item]
        };
      }
      return category;
    }));
  };

  const getPreferenceScore = () => {
    const totalSelected = categories.reduce((sum, cat) => sum + cat.selectedItems.length, 0);
    const totalItems = categories.reduce((sum, cat) => sum + cat.items.length, 0);
    return Math.round((totalSelected / totalItems) * 100);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Preferences</h2>
            <p className="text-gray-600">Fine-tune your taste profile for better trend predictions</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm">
              <span className="text-2xl font-bold text-blue-600">{getPreferenceScore()}%</span>
            </div>
            <p className="text-sm text-gray-600">Profile Complete</p>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {categories.map((category) => (
          <div key={category.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <category.icon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{category.name}</h3>
                  <p className="text-sm text-gray-500">
                    {category.selectedItems.length} of {category.items.length} selected
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-2 gap-3">
                {category.items.map((item) => {
                  const isSelected = category.selectedItems.includes(item);
                  return (
                    <button
                      key={item}
                      onClick={() => togglePreference(category.id, item)}
                      className={`p-3 rounded-xl text-sm font-medium transition-all duration-200 border ${
                        isSelected
                          ? 'bg-blue-50 border-blue-200 text-blue-700 shadow-sm'
                          : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{item}</span>
                        {isSelected && <Star className="w-4 h-4 fill-current" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Qloo Integration Status */}
      <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6 border border-teal-100">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
            <Palette className="w-6 h-6 text-teal-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">Qloo Integration</h3>
            <p className="text-gray-600 text-sm">
              Your preferences are being analyzed using Qloo's cultural taste intelligence to provide more accurate trend predictions.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-green-600">Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};