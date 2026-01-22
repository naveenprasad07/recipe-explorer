package com.example.recipeapi.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "recipes")
@Data
public class Recipe {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "cuisine")
    private String cuisine;

    @Column(name = "title")
    private String title;

    @Column(name = "rating")
    private Double rating;

    @Column(name = "prep_time")
    private Integer prepTime;

    @Column(name = "cook_time")
    private Integer cookTime;

    @Column(name = "total_time")
    private Integer totalTime;
    

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "ingredients", columnDefinition = "JSON")
    private String ingredients; 
    @Column(name = "instructions", columnDefinition = "JSON")
    private String instructions; 

    @Column(name = "nutrients", columnDefinition = "JSON")
    private String nutrients;

    @Column(name = "serves")
    private String serves;

    @Column(name = "calories")
    private Integer calories; // Extracted for filtering
}