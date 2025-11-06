import React, { useState, useEffect } from 'react';
import type { Category } from '../types';
import { CloseIcon } from './Icons';

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: Category | null;
  categories: Category[];
  onSave: (categoryData: Category) => void;
}

const CategoryModal: React.FC<CategoryModalProps> = ({ isOpen, onClose, category, categories, onSave }) => {
  const [formData, setFormData] = useState<Category>({
    id: '',
    name: '',
    parentId: null
  });

  useEffect(() => {
    if (category) {
      setFormData(category);
    } else {
      setFormData({
        id: '',
        name: '',
        parentId: null
      });
    }
  }, [category, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.id || !formData.name) {
      alert('অনুগ্রহ করে সকল ফিল্ড পূরণ করুন।');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md relative" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold text-navy-blue">{category ? 'বিভাগ সম্পাদন করুন' : 'নতুন বিভাগ যোগ করুন'}</h2>
          <button onClick={onClose}><CloseIcon /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium">বিভাগের আইডি</label>
            <input
              name="id"
              value={formData.id}
              onChange={handleChange}
              placeholder="এক্স: fiction, non-fiction"
              disabled={!!category}
              className="w-full border p-2 rounded bg-white text-gray-800 disabled:bg-gray-100"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">বিভাগের নাম</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="এক্স: ফিকশন"
              className="w-full border p-2 rounded bg-white text-gray-800"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">প্যারেন্ট বিভাগ (ঐচ্ছিক - সাবক্যাটেগরির জন্য)</label>
            <select
              name="parentId"
              value={formData.parentId || ''}
              onChange={handleChange}
              className="w-full border p-2 rounded bg-white text-gray-800"
            >
              <option value="">মেইন বিভাগ (কোনো প্যারেন্ট নেই)</option>
              {categories.filter(c => c.parentId === null).map(parentCategory => (
                <option key={parentCategory.id} value={parentCategory.id}>{parentCategory.name}</option>
              ))}
            </select>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded">বাতিল করুন</button>
            <button type="submit" className="bg-soft-gold text-navy-blue font-bold py-2 px-4 rounded">সংরক্ষণ করুন</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CategoryModal;
