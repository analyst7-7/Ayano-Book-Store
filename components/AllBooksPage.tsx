import React, { useState, useMemo } from 'react';
import type { Book, Category } from '../types';
import BookCard from './BookCard';

interface AllBooksPageProps {
  books: Book[];
  categories: Category[];
  onBuyNow: (book: Book | Partial<Book>) => void;
  onViewDetails: (book: Book | Partial<Book>) => void;
}

const AllBooksPage: React.FC<AllBooksPageProps> = ({ books, categories, onBuyNow, onViewDetails }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBooks = useMemo(() => {
    return books
      .filter(book => {
        let categoryMatch = selectedCategory === 'all';

        if (!categoryMatch) {
          // Check if selected category matches directly
          categoryMatch = book.categoryId === selectedCategory;

          // If not, check if selected category is a main category and book belongs to any of its subcategories
          if (!categoryMatch) {
            const selectedCategoryObj = categories.find(c => c.id === selectedCategory);
            if (selectedCategoryObj && selectedCategoryObj.parentId === null) {
              // Selected category is a main category, check if book belongs to any subcategory
              const subcategories = categories.filter(c => c.parentId === selectedCategory);
              categoryMatch = subcategories.some(sub => book.categoryId === sub.id);
            }
          }
        }

        const searchMatch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) || book.author.toLowerCase().includes(searchTerm.toLowerCase());
        return categoryMatch && searchMatch;
      });
  }, [books, categories, selectedCategory, searchTerm]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold font-heading text-navy-blue mb-4 bg-gradient-to-r from-navy-blue via-blue-800 to-navy-blue bg-clip-text text-transparent">
            <i className="fas fa-books mr-4 text-soft-gold"></i>
            আমাদের বইয়ের সংগ্রহ
          </h1>
          <p className="text-xl text-gray-600 mt-4 max-w-3xl mx-auto leading-relaxed">
            আপনার পড়ার আগ্রহ মেটাতে বইয়ের বিশাল সম্ভার অন্বেষণ করুন। হাজারো বইয়ের মধ্যে আপনার পছন্দ খুঁজে নিন।
          </p>
          <div className="mt-6 flex justify-center">
            <div className="bg-gradient-to-r from-soft-gold/20 to-yellow-400/20 px-6 py-2 rounded-full">
              <span className="text-navy-blue font-semibold">{filteredBooks.length}টি বই উপলব্ধ</span>
            </div>
          </div>
        </div>

        {/* Category Carousel */}
        <div className="w-full mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-lg font-bold text-navy-blue mb-4 flex items-center">
              <i className="fas fa-tags mr-2 text-soft-gold"></i>
              বিভাগসমূহ
            </h3>
            <div className="overflow-x-auto">
              <div className="flex space-x-3 pb-2 min-w-max">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`flex-shrink-0 px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap ${
                    selectedCategory === 'all'
                      ? 'bg-gradient-to-r from-navy-blue to-blue-800 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md'
                  }`}
                >
                  <i className="fas fa-th-large mr-2"></i>
                  সব
                </button>
                {categories.filter(category => category.parentId === null).map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex-shrink-0 px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-soft-gold to-yellow-400 text-navy-blue shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md'
                    }`}
                  >
                    <i className="fas fa-folder mr-2"></i>
                    {category.name}
                  </button>
                ))}
                {categories.filter(category => category.parentId !== null).map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex-shrink-0 px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                        : 'bg-blue-50 text-blue-700 hover:bg-blue-100 hover:shadow-md'
                    }`}
                  >
                    <i className="fas fa-file-alt mr-2"></i>
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="w-full bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
          <div className="flex justify-center">
            <div className="relative w-full max-w-md">
              <input
                type="text"
                placeholder="বই বা লেখক খুঁজুন..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full px-6 py-3 pl-12 border-2 border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-soft-gold focus:border-transparent bg-white text-gray-800 shadow-sm hover:shadow-md transition-all duration-300"
              />
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                <i className="fas fa-search"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Book Grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
            {filteredBooks.map((book, index) => (
              <div key={book.id} className="transform hover:scale-105 transition-all duration-300" style={{animationDelay: `${index * 50}ms`}}>
                <BookCard
                  book={book}
                  onBuyNow={onBuyNow}
                  onViewDetails={onViewDetails}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="text-6xl mb-4 text-gray-300">
              <i className="fas fa-search"></i>
            </div>
            <p className="text-xl text-gray-500 font-medium">দুঃখিত, কোনো বই পাওয়া যায়নি।</p>
            <p className="text-gray-400 mt-2">অনুগ্রহ করে আপনার ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AllBooksPage;