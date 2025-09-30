import React, { useState, useEffect } from 'react';
import { Bookmark, Heart, Clock } from 'lucide-react';

const Header: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ja-JP', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    });
  };

  return (
    <header className="relative h-32 overflow-hidden shadow-lg">
      <img
        src="/image/header-bg.jpeg"
        alt="ヘッダー背景"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 h-full flex items-center">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-white/20 rounded-full backdrop-blur-sm">
              <Heart className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">お気に入りサイト</h1>
              <p className="text-white/90 text-xs">あなたの好きなウェブサイトコレクション</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="text-right">
              <div className="flex items-center space-x-3 text-white">
                <Clock className="h-6 w-6" />
                <span className="text-lg font-mono font-bold">{formatTime(currentTime)}</span>
              </div>
              <div className="text-white/80 text-sm mt-1">
                {formatDate(currentTime)}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Bookmark className="h-4 w-4 text-white" />
              <span className="text-xs font-medium text-white">コレクション</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;