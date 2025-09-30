import React from 'react';
import { Category } from '../types';
import { Play, Tv, BookOpen, MoreHorizontal } from 'lucide-react';

interface CategoryTabsProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const categoryInfo = {
  video: { label: '動画', icon: Play, color: 'bg-red-500' },
  anime: { label: 'アニメ', icon: Tv, color: 'bg-blue-500' },
  manga: { label: '漫画', icon: BookOpen, color: 'bg-green-500' },
  other: { label: 'その他', icon: MoreHorizontal, color: 'bg-gray-500' }
};

const CategoryTabs: React.FC<CategoryTabsProps> = ({ activeCategory, onCategoryChange }) => {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex space-x-8">
          {(Object.keys(categoryInfo) as Category[]).map((category) => {
            const { label, icon: Icon, color } = categoryInfo[category];
            const isActive = activeCategory === category;
            
            return (
              <button
                key={category}
                onClick={() => onCategoryChange(category)}
                className={`
                  group flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-all duration-200
                  ${isActive 
                    ? `border-purple-500 text-purple-600 dark:text-purple-400` 
                    : `border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:border-gray-300 dark:hover:border-gray-600`
                  }
                `}
              >
                <div className={`
                  p-1.5 rounded-md transition-colors duration-200
                  ${isActive 
                    ? `${color} text-white` 
                    : `bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 group-hover:bg-gray-200 dark:group-hover:bg-gray-600`
                  }
                `}>
                  <Icon className="h-4 w-4" />
                </div>
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default CategoryTabs;