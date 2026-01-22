package com.example.recipeapi.service;

import com.example.recipeapi.entity.Recipe;
import com.example.recipeapi.repository.RecipeRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.InputStream;

@Service
public class RecipeService {

    @Autowired
    private RecipeRepository repository;

    public void loadRecipesFromJson() throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        InputStream inputStream = getClass().getResourceAsStream("/US_recipes_null.json");

        if (inputStream == null) {
            throw new IllegalStateException("JSON file /US_recipes_null.json not found in resources");
        }

        JsonNode root = mapper.readTree(inputStream);

        // Check if root is an object with numbered keys ("0", "1", ...)
        if (root.isObject()) {
            for (JsonNode recipeNode : root) {   // iterates over all values
                if (!recipeNode.isObject()) continue; // skip invalid entries

                Recipe recipe = new Recipe();

                // Basic fields
                recipe.setCuisine(recipeNode.path("cuisine").asText(null));
                recipe.setTitle(recipeNode.path("title").asText(null));
                recipe.setDescription(recipeNode.path("description").asText(null));
                recipe.setServes(recipeNode.path("serves").asText(null));

                // Numeric fields with NaN → null handling
                recipe.setRating(parseDoubleOrNull(recipeNode.path("rating")));
                recipe.setPrepTime(parseIntOrNull(recipeNode.path("prep_time")));
                recipe.setCookTime(parseIntOrNull(recipeNode.path("cook_time")));
                recipe.setTotalTime(parseIntOrNull(recipeNode.path("total_time")));

                // Nutrients JSON string
                JsonNode nutrientsNode = recipeNode.path("nutrients");
                if (nutrientsNode.isObject()) {
                    recipe.setNutrients(nutrientsNode.toString());

                    // Extract clean calories number
                    String calStr = nutrientsNode.path("calories").asText(null);
                    if (calStr != null) {
                        try {
                            String numeric = calStr.replaceAll("[^0-9]", "");
                            recipe.setCalories(Integer.parseInt(numeric));
                        } catch (NumberFormatException ignored) {
                            // leave calories as null
                        }
                    }
                }

                repository.save(recipe);
            }
        } else {
            throw new IllegalStateException("Root of JSON is not an object");
        }

        System.out.println("Recipe loading completed.");
    }

    private Double parseDoubleOrNull(JsonNode node) {
        if (node.isMissingNode() || node.isNull()) return null;
        String text = node.asText(null);
        if (text == null || "NaN".equalsIgnoreCase(text) || "null".equalsIgnoreCase(text)) {
            return null;
        }
        try {
            return node.asDouble();
        } catch (Exception e) {
            return null;
        }
    }

    private Integer parseIntOrNull(JsonNode node) {
        if (node.isMissingNode() || node.isNull()) return null;
        String text = node.asText(null);
        if (text == null || "NaN".equalsIgnoreCase(text) || "null".equalsIgnoreCase(text)) {
            return null;
        }
        try {
            return node.asInt();
        } catch (Exception e) {
            return null;
        }
    }
}