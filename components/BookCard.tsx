import React from 'react';
import type { Book } from '../types';

interface BookCardProps {
  book: Partial<Book>;
  onBuyNow: (book: Partial<Book>) => void;
  onViewDetails: (book: Partial<Book>) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onBuyNow, onViewDetails }) => {
  const handleBuyNowClick = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    onBuyNow(book);
  };
  
  return (
    <div
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col cursor-pointer group border border-gray-100 hover:border-soft-gold/30"
      onClick={() => onViewDetails(book)}
    >
      <div className="relative overflow-hidden h-64 bg-gradient-to-br from-gray-100 to-gray-200">
        <img src={book.coverImage} alt={`Cover of ${book.title}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-3 right-3 bg-soft-gold text-navy-blue text-xs font-bold px-2 py-1 rounded-full shadow-md">
          <i className="fas fa-sparkles mr-1"></i>
          নতুন
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold font-heading text-navy-blue mb-2 line-clamp-2 group-hover:text-blue-800 transition-colors">{book.title}</h3>
        <p className="text-gray-600 text-sm mb-3 flex items-center">
          <i className="fas fa-user-edit mr-2 text-gray-500"></i> {book.author}
        </p>
        <p className="text-gray-500 text-sm flex-grow leading-relaxed line-clamp-2">{book.tagline}</p>
        <div className="mt-5 flex justify-between items-center">
          <p className="text-2xl font-bold text-navy-blue bg-gradient-to-r from-navy-blue to-blue-800 bg-clip-text text-transparent">
            {book.price ? `৳${book.price}` : ''}
          </p>
          {book.price && (
            <button
                onClick={handleBuyNowClick}
                className="bg-gradient-to-r from-soft-gold to-yellow-400 text-navy-blue font-bold py-2.5 px-5 rounded-lg hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
            >
                <i className="fas fa-shopping-cart mr-2"></i>
                কিনুন
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookCard;