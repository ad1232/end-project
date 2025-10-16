// Hämta element
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const resultsContainer = document.getElementById("results");

// Lyssna på klick
searchBtn.addEventListener("click", function() {
  const query = searchInput.value.trim();

  if (query === "") {
    resultsContainer.innerHTML = "<p>❗Skriv in ett sökord först.</p>";
    return;
  }

  // Hämta data från TheMealDB
  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
    .then(response => response.json())
    .then(data => {
      resultsContainer.innerHTML = "";

      if (!data.meals) {
        resultsContainer.innerHTML = "<p>Inga recept hittades.</p>";
        return;
      }

      // Skapa ett kort för varje måltid
      data.meals.forEach(meal => {
        const mealCard = document.createElement("div");
        mealCard.classList.add("meal-card");

        mealCard.innerHTML = `
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
          <div class="meal-info">
            <h3>${meal.strMeal}</h3>
            <p><strong>Kategori:</strong> ${meal.strCategory}</p>
            <p><strong>Ursprung:</strong> ${meal.strArea}</p>
          </div>
        `;

        resultsContainer.appendChild(mealCard);
      });
      // Hämtar fel ifall inte api svara eller liknande
    })
    .catch(error => {
      console.error("Fel vid hämtning:", error);
      resultsContainer.innerHTML = "<p>⚠️ Ett fel uppstod vid hämtning av data.</p>";
    });
});

