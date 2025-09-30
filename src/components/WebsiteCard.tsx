import React, { useState } from 'react';
import { Website } from '../types';
import { ExternalLink } from 'lucide-react';

interface WebsiteCardProps {
  website: Website;
}

const WebsiteCard: React.FC<WebsiteCardProps> = ({ website }) => {
  const [imageError, setImageError] = useState(false);
  
  const handleClick = () => {
    window.open(website.url, '_blank', 'noopener,noreferrer');
  };

  // faviconを自動取得する関数
  const getFaviconUrl = (url: string) => {
    try {
      const domain = new URL(url).hostname;
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
    } catch {
      return website.imageUrl; // URLが無効な場合は元のimageUrlを使用
    }
  };

  // カテゴリー表示用の関数
  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'video': return '動画';
      case 'anime': return 'アニメ';
      case 'manga': return '漫画';
      case 'other': return 'その他';
      default: return 'その他';
    }
  };

  return (
    <div 
      onClick={handleClick}
      className="group bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden transform hover:-translate-y-1"
    >
      <div className="relative overflow-hidden bg-gray-100 dark:bg-gray-700">
        <div className="w-full h-48 flex items-center justify-center">
          {!imageError ? (
            <img
              src={getFaviconUrl(website.url)}
              alt={website.title}
              className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full text-gray-400 dark:text-gray-500">
              <div className="text-center">
                <div className="text-4xl mb-2">🌐</div>
                <div className="text-sm">アイコンなし</div>
              </div>
            </div>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-3 right-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <ExternalLink className="h-4 w-4 text-gray-700 dark:text-gray-300" />
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
          {website.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          {website.description}
        </p>
      </div>
      
      <div className="px-6 pb-6">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wide">
            {getCategoryLabel(website.category)}
          </span>
          <div className="flex items-center space-x-1 text-purple-600 dark:text-purple-400 text-sm font-medium">
            <span>サイトを見る</span>
            <ExternalLink className="h-3 w-3" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebsiteCard;