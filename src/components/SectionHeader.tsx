import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  sponsored?: boolean;
  recommended?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  title, 
  subtitle, 
  sponsored = false,
  recommended = false
 }) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <div>
        <h2 className="text-lg font-bold text-gray-800">{title}</h2>
        {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        {sponsored && <p className="text-xs text-gray-500">Sponsored</p>}
        {recommended && <p className="text-xs text-gray-500">Recommended for you</p>}
      </div>
      <a href="#" className="text-sm text-blue-600 hover:underline">See all</a>
    </div>
  );
};

export default SectionHeader;