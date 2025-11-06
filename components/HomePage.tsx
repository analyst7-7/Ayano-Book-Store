import React from 'react';
import type { Book } from '../types';
import BookCard from './BookCard';

interface HomePageProps {
  books: Book[];
  onViewAllBooks: () => void;
  onBuyNow: (book: Book) => void;
  onViewDetails: (book: Book) => void;
}

const HomePage: React.FC<HomePageProps> = ({ books, onViewAllBooks, onBuyNow, onViewDetails }) => {
  const featuredBooks = books.filter(b => b.isFeatured).slice(0, 4);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-navy-blue via-blue-900 to-navy-blue text-white py-20 md:py-32 text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{backgroundImage: "url('https://picsum.photos/seed/library/1600/900')"}}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-blue/80 to-transparent"></div>
        <div className="relative container mx-auto px-4">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-4 bg-gradient-to-r from-soft-gold to-yellow-300 bg-clip-text text-transparent">
              <i className="fas fa-book-open mr-4 text-soft-gold"></i>
              আপনার পরবর্তী প্রিয় বইটি খুঁজুন
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-gray-100 leading-relaxed">
              সরাসরি আপনার দোরগোড়ায় পৌঁছে যাবে - হাজারো বইয়ের মধ্যে আপনার পছন্দ খুঁজে নিন
            </p>
            <button
              onClick={onViewAllBooks}
              className="bg-gradient-to-r from-soft-gold to-yellow-400 text-navy-blue font-bold py-4 px-10 rounded-full hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <i className="fas fa-search mr-2"></i>
              বই ব্রাউজ করুন
            </button>
            <p className="mt-6 text-gray-200 text-sm bg-white/10 backdrop-blur-sm rounded-full py-2 px-4 inline-block">
              <i className="fas fa-truck mr-2"></i>
              সারা দেশে ক্যাশ অন ডেলিভারি উপলব্ধ
            </p>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-soft-gold/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-yellow-300/10 rounded-full blur-2xl"></div>
      </section>

      {/* Featured Books */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-heading text-navy-blue mb-4 relative">
              <span className="relative z-10">
                <i className="fas fa-star text-soft-gold mr-2"></i>
                বিশেষ বইসমূহ
              </span>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-soft-gold to-yellow-400 rounded-full"></div>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              আমাদের সবচেয়ে জনপ্রিয় এবং প্রশংসিত বইগুলো দেখুন
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredBooks.map((book, index) => (
              <div key={book.id} className="transform hover:scale-105 transition-all duration-300" style={{animationDelay: `${index * 100}ms`}}>
                <BookCard
                  book={book}
                  onBuyNow={onBuyNow}
                  onViewDetails={onViewDetails}
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button
              onClick={onViewAllBooks}
              className="bg-gradient-to-r from-navy-blue to-blue-800 text-white font-bold py-3 px-8 rounded-full hover:from-blue-800 hover:to-blue-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <i className="fas fa-books mr-2"></i>
              সব বই দেখুন
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;