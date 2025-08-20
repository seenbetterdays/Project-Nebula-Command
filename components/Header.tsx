
import React from 'react';
import { Icon } from './Icon';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700 backdrop-blur-sm">
      <div className="flex items-center space-x-3">
        <Icon name="satellite" className="w-8 h-8 text-cyan-400" />
        <h1 className="text-2xl font-bold text-gray-100 tracking-wider">
          PROJECT NEBULA COMMAND
        </h1>
      </div>
      <div className="flex items-center space-x-2">
        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
        <span className="text-sm text-green-400 font-medium">SYSTEMS OPERATIONAL</span>
      </div>
    </header>
  );
};
