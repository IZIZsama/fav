import React, { useState } from 'react';
import Header from './components/Header';
import CategoryTabs from './components/CategoryTabs';
import WebsiteGrid from './components/WebsiteGrid';
import AddWebsiteForm from './components/AddWebsiteForm';
import { sampleWebsites } from './data/sampleWebsites';
import { Website, Category } from './types';
import { Plus } from 'lucide-react';

function App() {
  const [websites, setWebsites] = useState<Website[]>(sampleWebsites);
  const [activeCategory, setActiveCategory] = useState<Category>('video');
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);

  const filteredWebsites = websites.filter(website => website.category === activeCategory);

  const handleAddWebsite = (newWebsite: Omit<Website, 'id'>) => {
    const website: Website = {
      ...newWebsite,
      id: Date.now().toString()
    };
    setWebsites([...websites, website]);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <CategoryTabs activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {activeCategory === 'video' ? '動画サイト' : 
               activeCategory === 'anime' ? 'アニメサイト' : '漫画サイト'}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              {filteredWebsites.length}個のサイトが登録されています
            </p>
          </div>
          
          <button
            onClick={() => setIsAddFormOpen(true)}
            className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            <Plus className="h-5 w-5" />
            <span>サイトを追加</span>
          </button>
        </div>

        <WebsiteGrid websites={filteredWebsites} />
      </main>

      <AddWebsiteForm
        isOpen={isAddFormOpen}
        onClose={() => setIsAddFormOpen(false)}
        onAdd={handleAddWebsite}
        activeCategory={activeCategory}
      />
    </div>
  );
}

export default App;