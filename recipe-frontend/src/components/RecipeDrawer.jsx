import { useState, useEffect } from "react";
import { formatTime } from "../utils/helpers";
import StarRating from "./StarRating";

export default function RecipeDrawer({ recipe, onClose }) {
  const [showTimes, setShowTimes] = useState(false);
  const [nutrients, setNutrients] = useState(null);
  const [parseError, setParseError] = useState(false);

  // Parse nutrients string → object only once when recipe changes
  useEffect(() => {
    if (!recipe?.nutrients) {
      setNutrients(null);
      return;
    }

    if (typeof recipe.nutrients === "string") {
      try {
        const parsed = JSON.parse(recipe.nutrients);
        setNutrients(parsed);
        setParseError(false);
      } catch (error) {
        console.error("Failed to parse nutrients:", error);
        setParseError(true);
        setNutrients(null);
      }
    } else if (
      typeof recipe.nutrients === "object" &&
      recipe.nutrients !== null
    ) {
      setNutrients(recipe.nutrients);
      setParseError(false);
    } else {
      setNutrients(null);
    }
  }, [recipe]);

  if (!recipe) return null;

  return (
    <div
      className="fixed inset-y-0 right-0 w-full max-w-lg bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50"
      role="dialog"
      aria-labelledby="drawer-title"
    >
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="p-6 border-b bg-indigo-600 text-white relative">
          <h2 id="drawer-title" className="text-2xl font-bold">
            {recipe.title}
          </h2>
          <p className="text-indigo-100 mt-1">
            {recipe.cuisine || "Unknown cuisine"}
          </p>
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white hover:text-gray-200 text-2xl"
            aria-label="Close drawer"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Description */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Description</h3>
            <p className="text-gray-700 leading-relaxed">
              {recipe.description || "No description available."}
            </p>
          </div>
          {/*
          <div>
            <h3 className="font-semibold text-lg mb-3">Ingredients</h3>
            {recipe.ingredients && recipe.ingredients.length > 0 ? (
              <ul className="list-disc pl-6 text-gray-700 space-y-1.5">
                {recipe.ingredients.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 italic">No ingredients available.</p>
            )}
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-3">Instructions</h3>
            {recipe.instructions && recipe.instructions.length > 0 ? (
              <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                {recipe.instructions.map((step, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-gray-500 italic">No instructions available.</p>
            )}
          </div>
          */}

          {/* Rating (optional – nice to have in drawer) */}
          {recipe.rating !== null && recipe.rating !== undefined && (
            <div>
              <h3 className="font-semibold text-lg mb-3">Rating</h3>
              <StarRating rating={recipe.rating} />
            </div>
          )}

          {/* Total Time – Expandable */}
          <div>
            <h3
              className="font-semibold text-lg mb-3 cursor-pointer flex items-center"
              onClick={() => setShowTimes(!showTimes)}
            >
              Total Time: {formatTime(recipe.totalTime)}
              <span className="ml-3 text-sm text-gray-500">
                {showTimes ? "▼" : "▶"}
              </span>
            </h3>
            {showTimes && (
              <div className="ml-6 mt-2 space-y-2 text-gray-600">
                <p>Prep Time: {formatTime(recipe.prepTime)}</p>
                <p>Cook Time: {formatTime(recipe.cookTime)}</p>
              </div>
            )}
          </div>

          {/* Serves */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Serves</h3>
            <p className="text-gray-700">{recipe.serves || "N/A"}</p>
          </div>

          {/* Nutrition – 9 fields as required */}
          <div>
            <h3 className="font-semibold text-lg mb-3">
              Nutrition (per serving)
            </h3>
            {parseError ? (
              <p className="text-red-600 italic">
                Error loading nutrition data. Please check the data format.
              </p>
            ) : nutrients ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-medium text-gray-700">Calories</p>
                  <p className="mt-1">{nutrients.calories || "N/A"}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-medium text-gray-700">Carbohydrates</p>
                  <p className="mt-1">
                    {nutrients.carbohydrateContent || "N/A"}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-medium text-gray-700">Protein</p>
                  <p className="mt-1">{nutrients.proteinContent || "N/A"}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-medium text-gray-700">Fat</p>
                  <p className="mt-1">{nutrients.fatContent || "N/A"}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-medium text-gray-700">Fiber</p>
                  <p className="mt-1">{nutrients.fiberContent || "N/A"}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-medium text-gray-700">Sugar</p>
                  <p className="mt-1">{nutrients.sugarContent || "N/A"}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-medium text-gray-700">Sodium</p>
                  <p className="mt-1">{nutrients.sodiumContent || "N/A"}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-medium text-gray-700">Cholesterol</p>
                  <p className="mt-1">
                    {nutrients.cholesterolContent || "N/A"}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-medium text-gray-700">Saturated Fat</p>
                  <p className="mt-1">
                    {nutrients.saturatedFatContent || "N/A"}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 italic">
                Nutrition information not available.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
