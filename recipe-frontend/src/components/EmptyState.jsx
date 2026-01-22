export default function EmptyState() {
  return (
    <div className="text-center py-12">
      <p className="text-gray-500 text-lg">No recipes found matching your filters.</p>
      <p className="text-gray-400 mt-2">Try adjusting the search criteria.</p>
    </div>
  );
}