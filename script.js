
// Select HTML Elements
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const mealContainer = document.getElementById("mealContainer");
const message = document.getElementById("message");


// Function to Search Meals
async function searchMeals() {

    // Get Search Value
    const searchValue = searchInput.value.trim();

    // Check Empty Search
    if (searchValue === "") {
        message.textContent = "Please enter a meal name!";
        mealContainer.innerHTML = "";
        return;
    }

    // Show Loading Message
    message.textContent = "Searching meals...";
    mealContainer.innerHTML = "";

    try {

        // API URL
        const apiURL =
            `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchValue)}`;

        // Fetch Data from API
        const response = await fetch(apiURL);

        // Convert Response to JSON
        const data = await response.json();

        // Get Meal Data
        const meals = data.meals;

        // Check if Meals Exist
        if (!meals) {
            message.textContent = "No meals found! Try another name.";
            return;
        }

        // Show Only First 5 Results
        const firstFiveMeals = meals.slice(0, 5);

        // Clear Previous Message
        message.textContent =
            `Showing ${firstFiveMeals.length} meal(s).`;

        // Display Meals
        firstFiveMeals.forEach(meal => {

            // Create Meal Card
            const mealCard = document.createElement("div");
            mealCard.classList.add("meal-card");

            // Create Meal Image
            const mealImage = document.createElement("img");
            mealImage.src = meal.strMealThumb;
            mealImage.alt = meal.strMeal;

            // Create Meal Information Section
            const mealInfo = document.createElement("div");
            mealInfo.classList.add("meal-info");

            // Meal Name
            const mealName = document.createElement("h3");
            mealName.textContent = meal.strMeal;

            // Meal Category
            const mealCategory = document.createElement("p");
            mealCategory.textContent =
                "Category: " + meal.strCategory;

            // Meal Area
            const mealArea = document.createElement("p");
            mealArea.textContent =
                "Cuisine: " + meal.strArea;

            // Add Elements to Meal Information
            mealInfo.appendChild(mealName);
            mealInfo.appendChild(mealCategory);
            mealInfo.appendChild(mealArea);

            // Add Image and Information to Card
            mealCard.appendChild(mealImage);
            mealCard.appendChild(mealInfo);

            // Add Card to Website
            mealContainer.appendChild(mealCard);

        });

    } catch (error) {

        // Handle Errors
        message.textContent =
            "Something went wrong! Please try again.";

        console.error("API Error:", error);
    }
}


// Search Button Click Event
searchBtn.addEventListener("click", searchMeals);


// Search Using Enter Key
searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchMeals();
    }

});


// Show Default Meals When Website Opens
searchInput.value = "Chicken";
searchMeals();
