
import React from 'react';
import Button from './Button';
import PlusIcon from './icons/PlusIcon';

interface HeaderProps {
  onAddNew: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAddNew }) => {
  return (
    <header className="mb-8">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div>
            <h1 className="text-4xl font-bold text-white tracking-tight">Favorite Movies & TV Shows</h1>
            <p className="mt-1 text-lg text-gray-400">Your personal collection, beautifully organized.</p>
        </div>
        <Button onClick={onAddNew} className="mt-4 md:mt-0">
          <PlusIcon className="w-5 h-5 mr-2" />
          Add New Entry
        </Button>
      </div>
    </header>
  );
};

export default Header;
