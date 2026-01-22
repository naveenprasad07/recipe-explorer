package com.example.recipeapi;

// import com.example.recipeapi.service.RecipeService;
// import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class RecipeApiApplication implements CommandLineRunner {

	// @Autowired
	// private RecipeService recipeService;

	public static void main(String[] args) {
		SpringApplication.run(RecipeApiApplication.class, args);
	}

	@Override
	public void run(String... args) throws Exception {
		// recipeService.loadRecipesFromJson();  // Load data on startup; comment out after first run
	}
}