import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import RecipeTable from './components/RecipeTable';
import RecipeDrawer from './components/RecipeDrawer';

const queryClient = new QueryClient();

function App() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-indigo-600 text-white py-6">
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="text-3xl font-bold">Recipe Explorer</h1>
            <p className="mt-1 text-indigo-100">Discover delicious recipes from around the world</p>
          </div>
        </header>

        <main>
          <RecipeTable onRowClick={setSelectedRecipe} />
        </main>

        {selectedRecipe && (
          <RecipeDrawer
            recipe={selectedRecipe}
            onClose={() => setSelectedRecipe(null)}
          />
        )}
      </div>
    </QueryClientProvider>
  );
}

export default App;