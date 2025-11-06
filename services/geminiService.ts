
import type { Book } from '../types';

/**
 * Local fallback generator for recommendations when the Gemini API isn't available.
 */
const generateLocalRecommendations = (book: Book): Partial<Book>[] => {
  const baseSeed = book.title || 'book';
  const recs: Partial<Book>[] = [];
  for (let i = 1; i <= 4; i++) {
    const title = `${book.title} — পরিপূরক ${i}`;
    recs.push({
      title,
      author: book.author || 'বহু লেখক',
      tagline: `যারা '${book.title}' পছন্দ করেছেন তাদের জন্য উপযোগী ${book.genre || 'বই'}.`,
      coverImage: `https://picsum.photos/seed/${encodeURIComponent(baseSeed + '-' + i)}/400/600`,
      description: book.description ? `${book.description.split('.').slice(0,2).join('.')}...` : undefined,
    });
  }
  return recs;
};

export const getSimilarBooks = async (book: Book): Promise<Partial<Book>[]> => {
  // Prefer explicit Vite env var if present, otherwise fall back to Node's process.env.
  const apiKey = (typeof import.meta !== 'undefined' && (import.meta as any).env && (import.meta as any).env.VITE_GOOGLE_GENAI_API_KEY) || process.env.API_KEY;

  // If there's no API key, return local recommendations immediately.
  if (!apiKey) {
    return generateLocalRecommendations(book);
  }

  try {
    // Dynamically import the SDK so bundlers don't include it on the client by default.
    const { GoogleGenAI, Type } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `"${book.title}" (লেখক: ${book.author}, ধরণ: ${book.genre}) বইটির উপর ভিত্তি করে ৪টি একই ধরণের বইয়ের সুপারিশ করুন। প্রতিটি বইয়ের জন্য একটি শিরোনাম, লেখক, একটি খুব ছোট এক বাক্যের ট্যাগলাইন এবং picsum.photos থেকে একটি ছবি URL দিন (ফরম্যাট: https://picsum.photos/seed/your-seed/400/600)। অনুগ্রহ করে সব প্রতিক্রিয়া বাংলা ভাষায় দিন।`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  author: { type: Type.STRING },
                  tagline: { type: Type.STRING },
                  coverImage: { type: Type.STRING },
                },
              },
            },
          },
          required: ['recommendations'],
        },
      },
    });

    const jsonText = response.text?.trim();
    if (!jsonText) return generateLocalRecommendations(book);
    const parsed = JSON.parse(jsonText);
    return parsed.recommendations || generateLocalRecommendations(book);
  } catch (error) {
    // If anything goes wrong (SDK not usable in the browser, network failure, parse error),
    // log and return local recommendations so the UI still shows items.
    console.error('Error fetching similar books from Gemini API, falling back to local recs:', error);
    return generateLocalRecommendations(book);
  }
};
