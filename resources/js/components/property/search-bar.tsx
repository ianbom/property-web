import { useState } from 'react';

interface SearchBarProps {
    placeholder?: string;
    onSearch?: (query: string) => void;
}

export default function SearchBar({ placeholder = 'Address, City, Zip, or Neighborhood', onSearch }: SearchBarProps) {
    const [query, setQuery] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setQuery(e.target.value);
        onSearch?.(e.target.value);
    };

    return (
        <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <span className="material-symbols-outlined" style={{ color: '#9ca3af' }}>search</span>
            </div>
            <input
                type="text"
                value={query}
                onChange={handleChange}
                placeholder={placeholder}
                style={{
                    width: '100%',
                    paddingLeft: 40,
                    paddingRight: 40,
                    paddingTop: 12,
                    paddingBottom: 12,
                    backgroundColor: '#f9fafb',
                    border: '1px solid #e5e7eb',
                    borderRadius: 12,
                    fontSize: 14,
                    color: '#111827',
                    outline: 'none',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                    fontFamily: "'Inter', sans-serif",
                }}
                onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#000';
                    e.currentTarget.style.boxShadow = '0 0 0 1px #000';
                }}
                onBlur={(e) => {
                    e.currentTarget.style.borderColor = '#e5e7eb';
                    e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)';
                }}
            />
            <div className="absolute inset-y-0 right-2 flex items-center">
                <button
                    className="rounded-lg p-1.5 transition-colors hover:bg-gray-200"
                    style={{ color: '#6b7280', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                    <span className="material-symbols-outlined" style={{ fontSize: 20 }}>tune</span>
                </button>
            </div>
        </div>
    );
}
