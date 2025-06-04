'use client';

import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import type React from 'react';

interface SearchBarProps {
  onSearchChange: (query: string) => void;
  placeholder?: string;
}

const SearchBar = ({ onSearchChange, placeholder = "Buscar por nombre, ingrediente o tipo de cocina..." }: SearchBarProps) => {
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  return (
    <div className="relative mb-8">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
      <Input
        type="search"
        placeholder={placeholder}
        onChange={handleInputChange}
        className="pl-10 pr-4 py-3 text-base rounded-lg shadow-sm focus:ring-2 focus:ring-primary"
        aria-label="Buscar platos"
      />
    </div>
  );
};

export default SearchBar;
