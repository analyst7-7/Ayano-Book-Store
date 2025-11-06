import React, { useState, useEffect } from 'react';
import type { Book, Category, Order, View, ContactInfo, PrivacyPolicyContent, ContactMessage } from './types';
import { books as mockBooks, categories as mockCategories, orders as mockOrders } from './data/mockData';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import AllBooksPage from './components/AllBooksPage';
import BookDetailPage from './components/BookDetailPage';
import ContactPage from './components/ContactPage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import AdminDashboard from './components/AdminDashboard';
import LoginPage from './components/LoginPage';
import OrderModal from './components/OrderModal';
import BookEditModal from './components/BookEditModal';
import CategoryModal from './components/CategoryModal';


const initialContactInfo: ContactInfo = {
    addressLines: ["আয়ান বুক স্টোর", "১২৩ বাংলাবাজার", "ঢাকা, বাংলাদেশ"],
    email: "themarufkhan.data@gmail.com",
    phone: "+8801739115752",
    hours: "শনি - বৃহস্পতি, সকাল ১০টা - রাত ৮টা",
};

const initialPrivacyPolicy: PrivacyPolicyContent = {
    title: "গোপনীয়তা নীতি",
    lastUpdated: "অক্টোবর ২৬, ২০২৩",
    sections: [
        { title: "তথ্য সংগ্রহ", content: "আমরা আপনার অর্ডার প্রক্রিয়া করার জন্য নাম, ঠিকানা, এবং ফোন নম্বরের মতো ব্যক্তিগত তথ্য সংগ্রহ করি।" },
        { title: "তথ্যের ব্যবহার", content: "আপনার তথ্য শুধুমাত্র অর্ডার পূরণ এবং গ্রাহক পরিষেবা প্রদানের জন্য ব্যবহার করা হয়। আমরা তৃতীয় পক্ষের কাছে আপনার তথ্য বিক্রয় বা শেয়ার করি না।" },
        { title: "নিরাপত্তা", content: "আপনার ব্যক্তিগত তথ্য সুরক্ষিত রাখতে আমরা শিল্প-মানের নিরাপত্তা ব্যবস্থা ব্যবহার করি।" },
        { title: "যোগাযোগ", content: "গোপনীয়তা নীতি সম্পর্কে আপনার কোনো প্রশ্ন থাকলে, অনুগ্রহ করে themarufkhan.data@gmail.com এ আমাদের সাথে যোগাযোগ করুন।" },
    ],
};

const App: React.FC = () => {
    const [view, setView] = useState<View>('home');
    const [books, setBooks] = useState<Book[]>(() => {
        try {
            const raw = localStorage.getItem('books');
            if (raw) return JSON.parse(raw) as Book[];
        } catch (e) { /* ignore */ }
        return mockBooks;
    });
    const [orders, setOrders] = useState<Order[]>(mockOrders);
    const [categories, setCategories] = useState<Category[]>(() => {
        try {
            const raw = localStorage.getItem('categories');
            if (raw) {
                const parsed = JSON.parse(raw) as Category[];
                // Ensure uncategorized category exists
                const hasUncategorized = parsed.some(c => c.id === 'uncategorized');
                if (!hasUncategorized) {
                    parsed.unshift({ id: 'uncategorized', name: 'অনির্ধারিত', parentId: null });
                }
                return parsed;
            }
        } catch (e) { /* ignore */ }
        return mockCategories;
    });
    
    const [contactInfo, setContactInfo] = useState<ContactInfo>(initialContactInfo);
    const [privacyPolicy, setPrivacyPolicy] = useState<PrivacyPolicyContent>(initialPrivacyPolicy);
    const [messages, setMessages] = useState<ContactMessage[]>(() => {
        try {
            const raw = localStorage.getItem('contact_messages');
            if (raw) return JSON.parse(raw) as ContactMessage[];
        } catch (e) { /* ignore */ }
        return [];
    });

    const [selectedBookForOrder, setSelectedBookForOrder] = useState<Book | null>(null);
    const [selectedBookForDetail, setSelectedBookForDetail] = useState<Book | null>(null);
    const [bookToEdit, setBookToEdit] = useState<Book | null>(null);
    const [categoryToEdit, setCategoryToEdit] = useState<Category | null>(null);

    const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
    const [isBookEditModalOpen, setIsBookEditModalOpen] = useState(false);
    const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
    
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [view]);

    // If user navigates directly to /admin or /admin-login, show admin view (login or dashboard)
    useEffect(() => {
        const path = window.location.pathname.replace(/\/$/, '');
        if (path === '/admin' || path === '/admin-login') {
            setView('admin');
        }
    }, []);

    const handleNavigate = (newView: View) => {
        setView(newView);
        // Update URL for admin view so it's bookmarkable but keep other views as-is
        if (newView === 'admin') {
            try { window.history.replaceState(null, '', '/admin'); } catch (e) { /* ignore in environments without history */ }
        } else {
            try { window.history.replaceState(null, '', '/'); } catch (e) { }
        }
    };

    const handleViewDetails = (book: Book | Partial<Book>) => {
        let fullBook = books.find(b => b.id === book.id);
        
        if (!fullBook && book.title && book.author) {
            const tempBook: Book = {
                id: book.id ?? Date.now(),
                title: book.title,
                author: book.author,
                price: book.price ?? 500,
                coverImage: book.coverImage ?? `https://picsum.photos/seed/${encodeURIComponent(book.title)}/400/600`,
                description: book.description ?? 'বিস্তারিত তথ্য শীঘ্রই যোগ করা হবে।',
                genre: book.genre ?? 'সুপারিশকৃত',
                categoryId: book.categoryId ?? 'uncategorized',
                tagline: book.tagline ?? 'একটি আকর্ষণীয় বই।',
                language: book.language ?? 'বাংলা',
                publisher: book.publisher ?? 'বিভিন্ন',
                isFeatured: book.isFeatured ?? false
            };
            setBooks(prev => [...prev, tempBook]);
            fullBook = tempBook;
        }

        if (fullBook) {
            setSelectedBookForDetail(fullBook);
            setView('bookDetail');
        } else {
            alert(`দুঃখিত, "${book.title}" বইটির বিস্তারিত তথ্য এই মুহূর্তে পাওয়া যাচ্ছে না।`);
        }
    };
    
    const handleBuyNow = (book: Book | Partial<Book>) => {
        let fullBook = books.find(b => b.id === book.id);
        if (!fullBook && book.title && book.author) {
             const tempBook: Book = {
                id: book.id ?? Date.now(),
                title: book.title,
                author: book.author,
                price: book.price ?? 500,
                coverImage: book.coverImage ?? `https://picsum.photos/seed/${encodeURIComponent(book.title)}/400/600`,
                description: book.description ?? 'বিস্তারিত তথ্য শীঘ্রই যোগ করা হবে।',
                genre: book.genre ?? 'সুপারিশকৃত',
                categoryId: book.categoryId ?? 'uncategorized',
                tagline: book.tagline ?? 'একটি আকর্ষণীয় বই।',
                language: book.language ?? 'বাংলা',
                publisher: book.publisher ?? 'বিভিন্ন',
                isFeatured: book.isFeatured ?? false
            };
            setBooks(prev => [...prev, tempBook]);
            fullBook = tempBook;
        }

        if(fullBook){
            setSelectedBookForOrder(fullBook);
            setIsOrderModalOpen(true);
        } else {
             alert(`দুঃখিত, "${book.title}" বইটি এই মুহূর্তে কেনা যাচ্ছে না।`);
        }
    };

    const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status' | 'date'>) => {
        const newOrder: Order = {
            ...orderData,
            id: `ORD-${String(Date.now()).slice(-4)}`,
            status: 'প্রক্রিয়াধীন',
            date: new Date().toISOString().split('T')[0],
        };
        setOrders(prev => [newOrder, ...prev]);
    };

    const handleContactSubmit = (data: { name: string; email: string; message: string }) => {
        const newMessage: ContactMessage = {
            id: `MSG-${String(Date.now()).slice(-6)}`,
            name: data.name,
            email: data.email,
            message: data.message,
            date: new Date().toISOString().split('T')[0],
            read: false,
        };
        setMessages(prev => [newMessage, ...prev]);
    };

    const handleDeleteMessage = (id: string) => {
        if (window.confirm('আপনি কি নিশ্চিতভাবে এই মেসেজটি ডিলিট করতে চান?')) {
            setMessages(prev => prev.filter(m => m.id !== id));
        }
    };

    const handleToggleMessageRead = (id: string) => {
        setMessages(prev => prev.map(m => m.id === id ? { ...m, read: !m.read } : m));
    };

    // Persist messages to localStorage so admin can see messages after page reloads (simple client-side persistence)
    useEffect(() => {
        try {
            localStorage.setItem('contact_messages', JSON.stringify(messages));
        } catch (e) { /* ignore */ }
    }, [messages]);

    // Persist categories to localStorage
    useEffect(() => {
        try {
            localStorage.setItem('categories', JSON.stringify(categories));
        } catch (e) { /* ignore */ }
    }, [categories]);

    // Persist books to localStorage
    useEffect(() => {
        try {
            localStorage.setItem('books', JSON.stringify(books));
        } catch (e) { /* ignore */ }
    }, [books]);

    const handleLogin = (username: string, password: string): boolean => {
        if (username === 'themarufkhancreation' && password === 'ayanstore$') {
            setIsAuthenticated(true);
            setView('admin');
            try { window.history.replaceState(null, '', '/admin'); } catch (e) { }
            return true;
        }
        return false;
    };
    
    const handleLogout = () => {
        setIsAuthenticated(false);
        setView('home');
        try { window.history.replaceState(null, '', '/'); } catch (e) { }
    }

    const handleAddBook = () => {
        setBookToEdit(null);
        setIsBookEditModalOpen(true);
    };

    const handleEditBook = (book: Book) => {
        setBookToEdit(book);
        setIsBookEditModalOpen(true);
    };

    const handleDeleteBook = (bookId: number) => {
        if(window.confirm("আপনি কি নিশ্চিতভাবে এই বইটি ডিলিট করতে চান?")) {
            setBooks(prev => prev.filter(b => b.id !== bookId));
        }
    };

    const handleSaveBook = (bookData: Omit<Book, 'id'> | Book) => {
        if ('id' in bookData) {
            setBooks(prev => prev.map(b => b.id === bookData.id ? bookData : b));
        } else {
            const newBook: Book = { ...bookData, id: Date.now() };
            setBooks(prev => [newBook, ...prev]);
        }
        setIsBookEditModalOpen(false);
        setBookToEdit(null);
    };

    const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
        setOrders(prev => prev.map(o => o.id === orderId ? {...o, status} : o));
    };

    const handleDeleteOrder = (orderId: string) => {
        if(window.confirm("আপনি কি নিশ্চিতভাবে এই অর্ডারটি ডিলিট করতে চান?")) {
            setOrders(prev => prev.filter(o => o.id !== orderId));
        }
    };

    const handleAddCategory = () => {
        setCategoryToEdit(null);
        setIsCategoryModalOpen(true);
    };

    const handleEditCategory = (category: Category) => {
        setCategoryToEdit(category);
        setIsCategoryModalOpen(true);
    };

    const handleDeleteCategory = (categoryId: string) => {
        const booksInCategory = books.filter(b => b.categoryId === categoryId);
        
        if(booksInCategory.length > 0) {
            const reassign = window.confirm(
                `এই বিভাগে ${booksInCategory.length}টি বই রয়েছে।\n\nঠিক ক্লিক করলে এগুলো "অনির্ধারিত" বিভাগে স্থানান্তরিত হবে।`
            );
            if (reassign) {
                setBooks(prev => prev.map(b => 
                    b.categoryId === categoryId 
                        ? { ...b, categoryId: 'uncategorized' } 
                        : b
                ));
                setCategories(prev => prev.filter(c => c.id !== categoryId));
            }
        } else {
            if(window.confirm("আপনি কি নিশ্চিতভাবে এই বিভাগটি ডিলিট করতে চান?")) {
                setCategories(prev => prev.filter(c => c.id !== categoryId));
            }
        }
    };

    const handleSaveCategory = (categoryData: Category) => {
        const existingCategory = categories.find(c => c.id === categoryData.id);
        if (existingCategory) {
            setCategories(prev => prev.map(c => c.id === categoryData.id ? categoryData : c));
        } else {
            setCategories(prev => [...prev, categoryData]);
        }
        setIsCategoryModalOpen(false);
        setCategoryToEdit(null);
    };

    const renderContent = () => {
        if (view === 'admin') {
            return isAuthenticated ? 
                <AdminDashboard 
                    books={books} 
                    orders={orders}
                    categories={categories}
                    contactInfo={contactInfo}
                    privacyPolicy={privacyPolicy}
                    messages={messages}
                    onAddBook={handleAddBook} 
                    onEditBook={handleEditBook} 
                    onDeleteBook={handleDeleteBook}
                    onAddCategory={handleAddCategory}
                    onEditCategory={handleEditCategory}
                    onDeleteCategory={handleDeleteCategory}
                    onUpdateOrderStatus={handleUpdateOrderStatus}
                    onDeleteOrder={handleDeleteOrder}
                    onSaveContactInfo={setContactInfo}
                    onSavePrivacyPolicy={setPrivacyPolicy}
                    onDeleteMessage={handleDeleteMessage}
                    onToggleMessageRead={handleToggleMessageRead}
                    onLogout={handleLogout} 
                /> : 
                <LoginPage onLogin={handleLogin} />;
        }
        
        switch (view) {
            case 'home':
                return <HomePage books={books} onViewAllBooks={() => setView('allBooks')} onBuyNow={handleBuyNow} onViewDetails={handleViewDetails} />;
            case 'allBooks':
                return <AllBooksPage books={books} categories={categories} onBuyNow={handleBuyNow} onViewDetails={handleViewDetails}/>;
            case 'bookDetail':
                return selectedBookForDetail ? <BookDetailPage book={selectedBookForDetail} onBuyNowClick={handleBuyNow} onViewDetails={handleViewDetails} /> : <HomePage books={books} onViewAllBooks={() => setView('allBooks')} onBuyNow={handleBuyNow} onViewDetails={handleViewDetails} />;
            case 'contact':
                return <ContactPage info={contactInfo} onSubmit={handleContactSubmit} />;
            case 'privacy':
                return <PrivacyPolicyPage content={privacyPolicy} />;
            default:
                return <HomePage books={books} onViewAllBooks={() => setView('allBooks')} onBuyNow={handleBuyNow} onViewDetails={handleViewDetails} />;
        }
    };

    return (
        <div className="bg-off-white font-body text-gray-800 min-h-screen flex flex-col">
            <Header onNavigate={handleNavigate} />
            <main className="flex-grow">
                {renderContent()}
            </main>
            <Footer onNavigate={handleNavigate} />

            {isOrderModalOpen && (
                <OrderModal
                    isOpen={isOrderModalOpen}
                    onClose={() => setIsOrderModalOpen(false)}
                    book={selectedBookForOrder}
                    onSubmit={handleOrderSubmit}
                />
            )}

            {isBookEditModalOpen && (
                <BookEditModal
                    isOpen={isBookEditModalOpen}
                    onClose={() => setIsBookEditModalOpen(false)}
                    book={bookToEdit}
                    onSave={handleSaveBook}
                    categories={categories}
                />
            )}

            {isCategoryModalOpen && (
                <CategoryModal
                    isOpen={isCategoryModalOpen}
                    onClose={() => setIsCategoryModalOpen(false)}
                    category={categoryToEdit}
                    categories={categories}
                    onSave={handleSaveCategory}
                />
            )}
        </div>
    );
};

export default App;