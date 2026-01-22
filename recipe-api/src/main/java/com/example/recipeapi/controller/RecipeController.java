package com.example.recipeapi.controller;

import com.example.recipeapi.entity.Recipe;
import com.example.recipeapi.repository.RecipeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import jakarta.persistence.criteria.Predicate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/recipes")
public class RecipeController {
    @Autowired
    private RecipeRepository repository;

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllRecipes(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int limit) {
        Pageable pageable = PageRequest.of(page - 1, limit);
        Page<Recipe> recipePage = repository.findAllByOrderByRatingDesc(pageable);
        Map<String, Object> response = new HashMap<>();
        response.put("page", page);
        response.put("limit", limit);
        response.put("total", recipePage.getTotalElements());
        response.put("data", recipePage.getContent());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/search")
    public ResponseEntity<Map<String, Object>> searchRecipes(
            @RequestParam(required = false) String calories,
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String cuisine,
            @RequestParam(required = false) String total_time,
            @RequestParam(required = false) String rating) {

        Specification<Recipe> spec = (root, query, cb) -> {
            Predicate p = cb.conjunction();
            if (title != null) p = cb.and(p, cb.like(cb.lower(root.get("title")), "%" + title.toLowerCase() + "%"));
            if (cuisine != null) p = cb.and(p, cb.like(cb.lower(root.get("cuisine")), "%" + cuisine.toLowerCase() + "%"));
            if (rating != null) p = cb.and(p, buildNumericPredicate(cb, root.get("rating"), rating));
            if (total_time != null) p = cb.and(p, buildNumericPredicate(cb, root.get("totalTime"), total_time));
            if (calories != null) p = cb.and(p, buildNumericPredicate(cb, root.get("calories"), calories));
            return p;
        };

        List<Recipe> results = repository.findAll(spec);
        Map<String, Object> response = new HashMap<>();
        response.put("data", results);
        return ResponseEntity.ok(response);
    }

    private Predicate buildNumericPredicate(jakarta.persistence.criteria.CriteriaBuilder cb, jakarta.persistence.criteria.Path<Number> path, String filter) {
        String operator = filter.replaceAll("[0-9.]", "");
        double value = Double.parseDouble(filter.replaceAll("[<>=]", ""));
        return switch (operator) {
            case ">=" -> cb.ge(path, value);
            case "<=" -> cb.le(path, value);
            case ">" -> cb.gt(path, value);
            case "<" -> cb.lt(path, value);
            default -> cb.equal(path, value);
        };
    }
}