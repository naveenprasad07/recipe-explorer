package com.example.recipeapi.repository;

import com.example.recipeapi.entity.Recipe;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface RecipeRepository extends JpaRepository<Recipe, Long>,JpaSpecificationExecutor<Recipe> {
    Page<Recipe> findAllByOrderByRatingDesc(Pageable pageable);

    // Base query; controller handles dynamic operators via Specifications or multiple methods
    @Query("SELECT r FROM Recipe r WHERE "
            + "(:title IS NULL OR LOWER(r.title) LIKE LOWER(CONCAT('%', :title, '%'))) AND "
            + "(:cuisine IS NULL OR r.cuisine = :cuisine)")
    List<Recipe> findByTitleAndCuisine(@Param("title") String title, @Param("cuisine") String cuisine);
}