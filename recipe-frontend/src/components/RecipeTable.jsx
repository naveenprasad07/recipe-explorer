import { useState } from 'react';
import { useRecipes, useSearchRecipes } from '../hooks/useRecipes';
import StarRating from './StarRating';
import SkeletonRow from './SkeletonRow';
import EmptyState from './EmptyState';
import { truncate, formatTime } from '../utils/helpers';

export default function RecipeTable({ onRowClick }) {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [filters, setFilters] = useState({});

  const { data: paginatedData, isLoading: isLoadingAll } = useRecipes(page, limit);
  const { data: searchData, isLoading: isSearching } = useSearchRecipes(filters);

  const data = Object.keys(filters).length > 0 ? searchData : paginatedData?.data || [];
  const total = paginatedData?.total || 0;
  const isLoading = isLoadingAll || isSearching;

  const handleFilterChange = (key, value) => {
    setFilters((prev) => {
      if (!value) {
        const { [key]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [key]: value };
    });
    setPage(1); // reset to first page on filter change
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <input
          placeholder="Title contains..."
          className="border rounded px-3 py-2"
          onChange={(e) => handleFilterChange('title', e.target.value)}
        />
        <input
          placeholder="Cuisine"
          className="border rounded px-3 py-2"
          onChange={(e) => handleFilterChange('cuisine', e.target.value)}
        />
        <input
          placeholder="Rating >= (e.g. 4.5)"
          className="border rounded px-3 py-2"
          onChange={(e) => handleFilterChange('rating', e.target.value)}
        />
        <input
          placeholder="Total time <= (min)"
          className="border rounded px-3 py-2"
          onChange={(e) => handleFilterChange('total_time', e.target.value)}
        />
        <input
          placeholder="Calories <= (e.g. 400)"
          className="border rounded px-3 py-2"
          onChange={(e) => handleFilterChange('calories', e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cuisine</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Serves</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {isLoading ? (
              Array(10).fill().map((_, i) => <SkeletonRow key={i} />)
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  <EmptyState />
                </td>
              </tr>
            ) : (
              data.map((recipe) => (
                <tr
                  key={recipe.id}
                  className="hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => onRowClick(recipe)}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {truncate(recipe.title, 50)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {recipe.cuisine || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <StarRating rating={recipe.rating} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatTime(recipe.total_time)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {recipe.serves || 'N/A'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {!isSearching && paginatedData && (
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-700">
              Showing {(page - 1) * limit + 1} to {Math.min(page * limit, total)} of {total} recipes
            </span>
            <select
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
              className="border rounded px-2 py-1 text-sm"
            >
              <option value={15}>15 per page</option>
              <option value={25}>25 per page</option>
              <option value={50}>50 per page</option>
            </select>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 border rounded disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page * limit >= total}
              className="px-4 py-2 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}