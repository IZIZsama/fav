import React from 'react';
import { Website } from '../types';
import WebsiteCard from './WebsiteCard';

interface WebsiteGridProps {
  websites: Website[];
}

const WebsiteGrid: React.FC<WebsiteGridProps> = ({ websites }) => {
  if (websites.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl">🔍</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">サイトが見つかりません</h3>
        <p className="text-gray-500 dark:text-gray-400">このカテゴリにはまだお気に入りのサイトがありません。</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {websites.map((website) => (
        <WebsiteCard key={website.id} website={website} />
      ))}
    </div>
  );
};

export default WebsiteGrid;