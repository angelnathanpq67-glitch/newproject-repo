import React from 'react';

interface CardProps {
  backgroundImage: string;
  title?: string;
  description?: string;
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ backgroundImage, title, description, children }) => {
  return (
    <div
      className="relative rounded-lg overflow-hidden shadow-md h-48 w-full md:w-64 bg-cover bg-center"
      style={{ backgroundImage:` url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-white p-4">
        {title && <h3 className="text-xl font-semibold mb-2">{title}</h3>}
        {description && <p className="text-sm">{description}</p>}
        {children}
      </div>
    </div>
  );
};

export default Card;