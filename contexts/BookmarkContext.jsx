import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BookmarkContext = createContext();

export const useBookmarks = () => {
    const context = useContext(BookmarkContext);
    if (!context) {
        throw new Error('useBookmarks must be used within BookmarkProvider');
    }
    return context;
};

export const BookmarkProvider = ({ children }) => {
    const [bookmarks, setBookmarks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadBookmarks();
    }, []);

    const loadBookmarks = async () => {
        try {
            const savedBookmarks = await AsyncStorage.getItem('userBookmarks');
            if (savedBookmarks) {
                setBookmarks(JSON.parse(savedBookmarks));
            }
        } catch (error) {
            console.error('Error loading bookmarks:', error);
        } finally {
            setLoading(false);
        }
    };

    const isBookmarked = (surahNumber, ayahNumber) => {
        return bookmarks.some(b => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber);
    };

    const toggleBookmark = async (bookmark) => {
        try {
            let updatedBookmarks;
            if (isBookmarked(bookmark.surahNumber, bookmark.ayahNumber)) {
                // Remove
                updatedBookmarks = bookmarks.filter(
                    b => !(b.surahNumber === bookmark.surahNumber && b.ayahNumber === bookmark.ayahNumber)
                );
            } else {
                // Add
                updatedBookmarks = [...bookmarks, { ...bookmark, dateAdded: new Date().toISOString() }];
            }

            setBookmarks(updatedBookmarks);
            await AsyncStorage.setItem('userBookmarks', JSON.stringify(updatedBookmarks));
        } catch (error) {
            console.error('Error toggling bookmark:', error);
        }
    };

    return (
        <BookmarkContext.Provider value={{ bookmarks, isBookmarked, toggleBookmark, loading }}>
            {children}
        </BookmarkContext.Provider>
    );
};

export default BookmarkContext;
