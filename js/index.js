var list = [
  // الوصفة 1: بيتزا مارغريتا
  {
    id: 1,
    nam: "Margherita Pizza",
    category: "Italian",
    difficulty: "Intermediate",
    image: "images/photo-1574071318508-1cdbab80d002.avif",
    description: "Classic Italian pizza with fresh mozzarella and basil",

    // ⭐ التقييم العشوائي الجديد
    rating: Math.floor(Math.random() * 2) + 4, // بين 4 و 5
    ratingCount: Math.floor(Math.random() * 200) + 50, // بين 50 و 250

    // ⏰ أوقات الطهي الجديدة
    cookTime: "45 Min",
    prepTime: "30 Min",
    totalTime: "75 Min",
    servings: "4 People", // عدد الأشخاص

    warning:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    warningColor: "danger",
    ingredients: {
      lineOne: "300g strong bread flour",
      lineTow: "200g crushed tomatoes",
      lineThree: "250g fresh mozzarella",
      lineFour: "Fresh basil leaves",
      lineFive: "2 tablespoons olive oil",
      lineSix: "2 cloves garlic, minced",
      lineSeven: "Salt and pepper to taste",
      lineEight: "Parmesan cheese for topping",
    },
    instructions: {
      lineOne: "Let pizza dough come to room temperature and rest for 1 hour",
      lineTow: "Preheat oven to maximum temperature (usually 250°C/480°F)",
      lineThree:
        "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce",
      lineFour: "Roll out dough on a floured surface to desired thickness",
      lineFive:
        "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil",
      lineSix:
        "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan",
    },
    nutrition: {
      calories: "580 kcal",
      protein: "24g",
      carbs: "68g",
      fat: "22g",
      fiber: "4g",
      sodium: "920mg",
    },
    tips: {
      lineOne: "Use a pizza stone for crispier crust",
      lineTow: "Don't overload with toppings - less is more",
      lineThree: "Add basil after baking to keep it fresh",
      lineFour: "Let dough rest properly for best texture",
    },
  },

  // الوصفة 2: معكرونة كاربونارا
  {
    id: 2,
    nam: "Spaghetti Carbonara",
    category: "Italian",
    difficulty: "Easy",
    image: "images/carbonara.jpg",
    description: "Creamy pasta with eggs, cheese, and pancetta",

    rating: Math.floor(Math.random() * 3) + 3, // بين 3 و 5
    ratingCount: Math.floor(Math.random() * 150) + 30, // بين 30 و 180
    cookTime: "15 Min",
    prepTime: "10 Min",
    totalTime: "25 Min",
    servings: "3 People",

    warning: "Quick recipe - ready in 20 minutes!",
    warningColor: "success",
    ingredients: {
      lineOne: "400g spaghetti",
      lineTow: "200g pancetta or guanciale",
      lineThree: "4 large eggs",
      lineFour: "100g pecorino cheese",
      lineFive: "50g parmesan",
      lineSix: "Black pepper",
      lineSeven: "Salt",
    },
    instructions: {
      lineOne: "Cook spaghetti in salted boiling water until al dente",
      lineTow: "Dice pancetta and fry until crispy",
      lineThree: "Whisk eggs with grated cheeses and black pepper",
      lineFour: "Drain pasta, reserving some pasta water",
      lineFive: "Mix hot pasta with pancetta, then quickly stir in egg mixture",
      lineSix: "Add pasta water to create creamy sauce",
    },
    nutrition: {
      calories: "650 kcal",
      protein: "28g",
      carbs: "75g",
      fat: "26g",
      fiber: "3g",
      sodium: "850mg",
    },
    tips: {
      lineOne: "Never add cream to traditional carbonara",
      lineTow: "Use pasta water to emulsify the sauce",
      lineThree: "Mix off heat to avoid scrambling eggs",
      lineFour: "Freshly ground black pepper is essential",
    },
  },

  // الوصفة 3: سلطة سيزر
  {
    id: 3,
    nam: "Caesar Salad",
    category: "Salad",
    difficulty: "Easy",
    image: "images/caesar-salad.jpg",
    description: "Crisp romaine with creamy Caesar dressing",

    rating: Math.floor(Math.random() * 2) + 4, // بين 4 و 5
    ratingCount: Math.floor(Math.random() * 100) + 20, // بين 20 و 120
    cookTime: "0 Min",
    prepTime: "15 Min",
    totalTime: "15 Min",
    servings: "2 People",

    warning: "Healthy and quick - ready in 15 minutes",
    warningColor: "success",
    ingredients: {
      lineOne: "2 romaine hearts",
      lineTow: "100g croutons",
      lineThree: "50g parmesan cheese",
      lineFour: "2 anchovy fillets",
      lineFive: "1 egg yolk",
      lineSix: "1 garlic clove",
      lineSeven: "Juice of 1 lemon",
      lineEight: "100ml olive oil",
      lineNine: "Worcestershire sauce",
    },
    instructions: {
      lineOne: "Wash and chop romaine lettuce",
      lineTow: "Make dressing: blend anchovies, garlic, egg yolk, lemon juice",
      lineThree: "Slowly drizzle in olive oil while blending",
      lineFour: "Add Worcestershire sauce and grated parmesan",
      lineFive: "Toss lettuce with dressing, croutons, and shaved parmesan",
    },
    nutrition: {
      calories: "320 kcal",
      protein: "15g",
      carbs: "12g",
      fat: "24g",
      fiber: "5g",
      sodium: "780mg",
    },
    tips: {
      lineOne: "Use fresh, cold lettuce",
      lineTow: "Make dressing just before serving",
      lineThree: "Add grilled chicken for protein",
      lineFour: "Homemade croutons taste better",
    },
  },

  // الوصفة 4: دجاج تيكا ماسالا
  {
    id: 4,
    nam: "Chicken Tikka Masala",
    category: "Indian",
    difficulty: "Intermediate",
    image: "images/tikka-masala.jpg",
    description: "Spicy grilled chicken in creamy tomato sauce",

    rating: Math.floor(Math.random() * 2) + 4, // بين 4 و 5
    ratingCount: Math.floor(Math.random() * 180) + 40, // بين 40 و 220
    cookTime: "30 Min",
    prepTime: "120 Min",
    totalTime: "150 Min",
    servings: "6 People",

    warning: "Marination required - plan 2+ hours ahead",
    warningColor: "danger",
    ingredients: {
      lineOne: "500g chicken breast",
      lineTow: "200g yogurt",
      lineThree: "2 tbsp tikka masala paste",
      lineFour: "400g canned tomatoes",
      lineFive: "100ml cream",
      lineSix: "1 onion",
      lineSeven: "3 garlic cloves",
      lineEight: "1 inch ginger",
      lineNine: "Coriander for garnish",
    },
    instructions: {
      lineOne: "Marinate chicken in yogurt and spices for 2 hours",
      lineTow: "Grill or bake chicken until cooked",
      lineThree: "Sauté onions, garlic, ginger until soft",
      lineFour: "Add tomatoes and masala paste, simmer 15 minutes",
      lineFive: "Blend sauce until smooth, add cream",
      lineSix: "Add chicken to sauce, simmer 10 minutes",
    },
    nutrition: {
      calories: "480 kcal",
      protein: "38g",
      carbs: "22g",
      fat: "26g",
      fiber: "4g",
      sodium: "950mg",
    },
    tips: {
      lineOne: "Marinate overnight for best flavor",
      lineTow: "Use full-fat yogurt for tender chicken",
      lineThree: "Adjust spice level to taste",
      lineFour: "Serve with basmati rice or naan",
    },
  },

  // الوصفة 5: سوشي رولز
  {
    id: 5,
    nam: "California Roll Sushi",
    category: "Japanese",
    difficulty: "Advanced",
    image: "images/sushi.jpg",
    description: "Fresh sushi rolls with crab, avocado and cucumber",

    rating: Math.floor(Math.random() * 2) + 4, // بين 4 و 5
    ratingCount: Math.floor(Math.random() * 120) + 25, // بين 25 و 145
    cookTime: "20 Min",
    prepTime: "40 Min",
    totalTime: "60 Min",
    servings: "4 People",

    warning: "Advanced technique - requires practice",
    warningColor: "danger",
    ingredients: {
      lineOne: "2 cups sushi rice",
      lineTow: "4 nori sheets",
      lineThree: "200g imitation crab",
      lineFour: "1 avocado",
      lineFive: "1 cucumber",
      lineSix: "Sesame seeds",
      lineSeven: "Soy sauce",
      lineEight: "Wasabi and ginger",
    },
    instructions: {
      lineOne: "Cook sushi rice according to package instructions",
      lineTow: "Slice crab, avocado, cucumber into thin strips",
      lineThree: "Place nori on bamboo mat, spread rice evenly",
      lineFour: "Add fillings in center, roll tightly using mat",
      lineFive: "Cut roll into 8 pieces with sharp knife",
      lineSix: "Serve with soy sauce, wasabi, pickled ginger",
    },
    nutrition: {
      calories: "350 kcal",
      protein: "12g",
      carbs: "55g",
      fat: "8g",
      fiber: "4g",
      sodium: "650mg",
    },
    tips: {
      lineOne: "Use sharp knife dipped in water for clean cuts",
      lineTow: "Don't overfill the rolls",
      lineThree: "Keep hands wet when handling rice",
      lineFour: "Serve immediately for best texture",
    },
  },

  // الوصفة 6: فاهيتا الدجاج
  {
    id: 6,
    nam: "Chicken Fajitas",
    category: "Mexican",
    difficulty: "Easy",
    image: "images/fajitas.jpg",
    description: "Sizzling chicken and vegetables with tortillas",

    rating: Math.floor(Math.random() * 3) + 3, // بين 3 و 5
    ratingCount: Math.floor(Math.random() * 140) + 35, // بين 35 و 175
    cookTime: "20 Min",
    prepTime: "15 Min",
    totalTime: "35 Min",
    servings: "5 People",

    warning: "One-pan meal - easy cleanup",
    warningColor: "success",
    ingredients: {
      lineOne: "500g chicken breast",
      lineTow: "3 bell peppers (different colors)",
      lineThree: "1 onion",
      lineFour: "2 tbsp fajita seasoning",
      lineFive: "8 flour tortillas",
      lineSix: "Sour cream",
      lineSeven: "Guacamole",
      lineEight: "Salsa",
    },
    instructions: {
      lineOne: "Slice chicken and vegetables into strips",
      lineTow: "Season chicken with fajita spices",
      lineThree: "Sauté chicken until cooked, set aside",
      lineFour: "Sauté peppers and onions until tender",
      lineFive: "Combine everything, cook 2 more minutes",
      lineSix: "Serve with warm tortillas and toppings",
    },
    nutrition: {
      calories: "420 kcal",
      protein: "35g",
      carbs: "45g",
      fat: "12g",
      fiber: "6g",
      sodium: "750mg",
    },
    tips: {
      lineOne: "Slice all ingredients uniformly for even cooking",
      lineTow: "Don't overcrowd the pan",
      lineThree: "Warm tortillas before serving",
      lineFour: "Make your own seasoning for less sodium",
    },
  },

  // الوصفة 7: براونيز الشوكولاتة
  {
    id: 7,
    nam: "Chocolate Brownies",
    category: "Dessert",
    difficulty: "Easy",
    image: "images/brownies.jpg",
    description: "Fudgy chocolate brownies with walnuts",

    rating: Math.floor(Math.random() * 2) + 4, // بين 4 و 5
    ratingCount: Math.floor(Math.random() * 300) + 100, // بين 100 و 400
    cookTime: "30 Min",
    prepTime: "15 Min",
    totalTime: "45 Min",
    servings: "8 People",

    warning: "Very addictive - make extra!",
    warningColor: "warning",
    ingredients: {
      lineOne: "200g dark chocolate",
      lineTow: "150g butter",
      lineThree: "3 eggs",
      lineFour: "200g sugar",
      lineFive: "100g flour",
      lineSix: "50g cocoa powder",
      lineSeven: "100g walnuts",
      lineEight: "1 tsp vanilla extract",
    },
    instructions: {
      lineOne: "Melt chocolate and butter together",
      lineTow: "Whisk eggs and sugar until fluffy",
      lineThree: "Combine chocolate mixture with egg mixture",
      lineFour: "Sift in flour and cocoa, fold gently",
      lineFive: "Add chopped walnuts and vanilla",
      lineSix: "Bake at 180°C for 25-30 minutes",
      lineSeven: "Let cool before cutting",
    },
    nutrition: {
      calories: "420 kcal",
      protein: "6g",
      carbs: "48g",
      fat: "24g",
      fiber: "3g",
      sodium: "180mg",
    },
    tips: {
      lineOne: "Don't overmix the batter",
      lineTow: "Use toothpick test for doneness",
      lineThree: "Better slightly undercooked than overcooked",
      lineFour: "Add sea salt on top before baking",
    },
  },

  // الوصفة 8: صينية بطاطس باللحم
  {
    id: 8,
    nam: "Potato Meat Tray",
    category: "Arabic",
    difficulty: "Easy",
    image: "images/potato-tray.jpg",
    description: "Layered potatoes with seasoned ground meat",

    rating: Math.floor(Math.random() * 2) + 4, // بين 4 و 5
    ratingCount: Math.floor(Math.random() * 180) + 50, // بين 50 و 230
    cookTime: "40 Min",
    prepTime: "25 Min",
    totalTime: "1 hour 5 Min",
    servings: "6 People",

    warning: "Comfort food - perfect for family dinners",
    warningColor: "info",
    ingredients: {
      lineOne: "6 medium potatoes",
      lineTow: "500g ground beef",
      lineThree: "2 onions",
      lineFour: "3 tomatoes",
      lineFive: "2 tbsp tomato paste",
      lineSix: "Spices (cumin, paprika, pepper)",
      lineSeven: "Oil for frying",
      lineEight: "Parsley for garnish",
    },
    instructions: {
      lineOne: "Peel and slice potatoes into rounds",
      lineTow: "Fry potatoes until golden, set aside",
      lineThree: "Cook ground beef with onions and spices",
      lineFour: "Add tomato paste and water, simmer 10 minutes",
      lineFive: "Layer potatoes and meat in baking dish",
      lineSix: "Bake at 200°C for 20 minutes",
      lineSeven: "Garnish with parsley",
    },
    nutrition: {
      calories: "520 kcal",
      protein: "28g",
      carbs: "45g",
      fat: "25g",
      fiber: "6g",
      sodium: "480mg",
    },
    tips: {
      lineOne: "Slice potatoes evenly for uniform cooking",
      lineTow: "Brown the meat well for more flavor",
      lineThree: "Add yogurt sauce on the side",
      lineFour: "Let it rest 10 minutes before serving",
    },
  },

  // الوصفة 9: سمك مشوي بالليمون
  {
    id: 9,
    nam: "Grilled Fish with Lemon",
    category: "Seafood",
    difficulty: "Medium",
    image: "images/grilled-fish.jpg",
    description: "Fresh fish grilled with lemon and herbs",

    rating: Math.floor(Math.random() * 2) + 4, // بين 4 و 5
    ratingCount: Math.floor(Math.random() * 90) + 20, // بين 20 و 110
    cookTime: "10 Min",
    prepTime: "30 Min",
    totalTime: "40 Min",
    servings: "4 People",

    warning: "Quick cooking - don't overcook the fish",
    warningColor: "warning",
    ingredients: {
      lineOne: "4 fish fillets (sea bass or salmon)",
      lineTow: "4 lemons",
      lineThree: "Fresh herbs (dill, parsley)",
      lineFour: "4 garlic cloves",
      lineFive: "Olive oil",
      lineSix: "Salt and pepper",
      lineSeven: "Vegetables for grilling",
    },
    instructions: {
      lineOne: "Marinate fish with lemon juice, oil, and herbs for 30 minutes",
      lineTow: "Preheat grill or grill pan",
      lineThree: "Grill fish 4-5 minutes per side",
      lineFour: "Grill lemon halves and vegetables alongside",
      lineFive: "Drizzle with olive oil before serving",
    },
    nutrition: {
      calories: "280 kcal",
      protein: "35g",
      carbs: "8g",
      fat: "12g",
      fiber: "2g",
      sodium: "350mg",
    },
    tips: {
      lineOne: "Don't move fish too much while grilling",
      lineTow: "Fish is done when it flakes easily",
      lineThree: "Use fresh lemon for best flavor",
      lineFour: "Serve immediately",
    },
  },

  // الوصفة 10: فطيرة التفاح
  {
    id: 10,
    nam: "Apple Pie",
    category: "Dessert",
    difficulty: "Medium",
    image: "images/apple-pie.jpg",
    description: "Classic American apple pie with cinnamon",

    rating: Math.floor(Math.random() * 2) + 4, // بين 4 و 5
    ratingCount: Math.floor(Math.random() * 220) + 60, // بين 60 و 280
    cookTime: "50 Min",
    prepTime: "30 Min",
    totalTime: "80 Min",
    servings: "8 People",

    warning: "Perfect for holidays and special occasions",
    warningColor: "info",
    ingredients: {
      lineOne: "6 apples (Granny Smith)",
      lineTow: "2 pie crusts",
      lineThree: "150g sugar",
      lineFour: "1 tbsp cinnamon",
      lineFive: "2 tbsp flour",
      lineSix: "1 tbsp lemon juice",
      lineSeven: "1 egg (for egg wash)",
      lineEight: "Vanilla ice cream (for serving)",
    },
    instructions: {
      lineOne: "Peel and slice apples thinly",
      lineTow: "Mix apples with sugar, cinnamon, flour, lemon juice",
      lineThree: "Line pie dish with one crust",
      lineFour: "Add apple filling",
      lineFive: "Cover with second crust, seal edges",
      lineSix: "Brush with egg wash, cut slits",
      lineSeven: "Bake at 190°C for 45-50 minutes",
      lineEight: "Cool before slicing",
    },
    nutrition: {
      calories: "380 kcal",
      protein: "4g",
      carbs: "62g",
      fat: "14g",
      fiber: "5g",
      sodium: "220mg",
    },
    tips: {
      lineOne: "Use tart apples for better flavor",
      lineTow: "Let pie cool completely before cutting",
      lineThree: "Serve warm with vanilla ice cream",
      lineFour: "Make decorative crust edges",
    },
  },

  // الوصفة 11: حمص بالطحينة
  {
    id: 11,
    nam: "Hummus",
    category: "Appetizer",
    difficulty: "Easy",
    image: "images/hummus.jpg",
    description: "Creamy chickpea dip with tahini and lemon",

    rating: Math.floor(Math.random() * 2) + 4, // بين 4 و 5
    ratingCount: Math.floor(Math.random() * 150) + 40, // بين 40 و 190
    cookTime: "0 Min",
    prepTime: "10 Min",
    totalTime: "10 Min",
    servings: "6 People",

    warning: "Healthy snack - high in protein and fiber",
    warningColor: "success",
    ingredients: {
      lineOne: "400g canned chickpeas",
      lineTow: "4 tbsp tahini",
      lineThree: "Juice of 2 lemons",
      lineFour: "2 garlic cloves",
      lineFive: "4 tbsp olive oil",
      lineSix: "Cumin",
      lineSeven: "Paprika",
      lineEight: "Parsley",
    },
    instructions: {
      lineOne: "Drain chickpeas, reserve some liquid",
      lineTow: "Blend chickpeas, tahini, lemon juice, garlic",
      lineThree: "Add chickpea liquid for desired consistency",
      lineFour: "Season with salt and cumin",
      lineFive: "Serve drizzled with olive oil",
      lineSix: "Garnish with paprika and parsley",
    },
    nutrition: {
      calories: "180 kcal",
      protein: "7g",
      carbs: "15g",
      fat: "11g",
      fiber: "6g",
      sodium: "280mg",
    },
    tips: {
      lineOne: "Peel chickpeas for extra smooth texture",
      lineTow: "Use fresh lemon juice",
      lineThree: "Adjust garlic to taste",
      lineFour: "Serve with warm pita bread",
    },
  },

  // الوصفة 12: رز بالدجاج العربي
  {
    id: 12,
    nam: "Arabic Chicken Rice",
    category: "Arabic",
    difficulty: "Medium",
    image: "images/chicken-rice.jpg",
    description: "Fragrant rice with spiced chicken",

    rating: Math.floor(Math.random() * 2) + 4, // بين 4 و 5
    ratingCount: Math.floor(Math.random() * 300) + 70, // بين 70 و 270
    cookTime: "45 min",
    prepTime: "30 min",
    totalTime: "75 min",
    servings: "8 People",

    warning: "Traditional dish - perfect for gatherings",
    warningColor: "info",
    ingredients: {
      lineOne: "1 whole chicken",
      lineTow: "2 cups basmati rice",
      lineThree: "2 onions",
      lineFour: "Spices (cardamom, cinnamon, bay leaves)",
      lineFive: "Almonds and raisins",
      lineSix: "Chicken broth",
      lineSeven: "Oil or ghee",
    },
    instructions: {
      lineOne: "Boil chicken with spices until cooked",
      lineTow: "Shred chicken, reserve broth",
      lineThree: "Sauté onions until golden",
      lineFour: "Wash and soak rice for 30 minutes",
      lineFive: "Cook rice in chicken broth",
      lineSix: "Layer chicken over rice",
      lineSeven: "Garnish with fried onions, almonds, raisins",
    },
    nutrition: {
      calories: "480 kcal",
      protein: "32g",
      carbs: "55g",
      fat: "15g",
      fiber: "3g",
      sodium: "520mg",
    },
    tips: {
      lineOne: "Use basmati rice for best results",
      lineTow: "Don't stir rice while cooking",
      lineThree: "Let rice rest before serving",
      lineFour: "Serve with yogurt sauce",
    },
  },
];

//list[rundom]
display();
function display() {
  var rundom = Math.floor(Math.random() * list.length);
  console.log(list[rundom].category);
  cartona = `<div class="card shadow-lg border-0 rounded-4 overflow-hidden">
        <div class="row g-0">
          <div class="col-lg-5">
          <div class="inner h-100 position-relative">
            <img
              id="imgg"
              src="${list[rundom].image}"
              class="w-100 h-100 object-fit-cover recipe-image"
              alt="${list[rundom].nam}"
            />
            <div
              class="position-absolute top-0 start-0 py-2 px-3 bg-white rounded-pill mt-3 ms-3"
            >
              <i class="fa fa-star text-warning"></i> ${list[rundom].rating}
              <span class="text-muted">(${list[rundom].ratingCount} reviews)</span>
            </div>
            <div
              class="position-absolute bottom-0 start-0 w80 m-auto py-3 mb-3 rounded-3 end-0 bg-white d-flex justify-content-around"
            >
              <div class="text-center">
                <i class="fa-solid fa-clock text-danger fs-4 py-1"></i>
                <p class="m-0 text-muted">Prep Time</p>
                <p class="m-0">${list[rundom].prepTime}</p>
              </div>
              <div class="text-center mx-2">
                <i class="fa-solid fa-fire-burner text-danger fs-4 py-1"></i>
                <p class="m-0 text-muted">Cook Time</p>
                <p class="m-0">${list[rundom].cookTime}</p>
              </div>
              <div class="text-center mx-2">
                <i class="fa-solid fa-users-line text-primary fs-4 py-1"></i>
                <p class="m-0 text-muted">Servings</p>
                <p class="m-0">${list[rundom].servings}</p>
              </div>
            </div>
          </div>
        </div>
          <div class="col-lg-7">
            <div class="p-4 p-lg-5 scrollable-content overflow-y-auto">
              <div class="d-flex gap-2 align-items-center mb-3">
                <span
                  id="difficultyy"
                  class="px-3 py-1 rounded-pill bg-secondary-subtle text-success small fw-semibold"
                  >${list[rundom].difficulty}</span
                >
                <span
                  id="categoryy"
                  class="px-3 py-1 rounded-pill bg-primary-subtle text-primary small fw-semibold"
                  >${list[rundom].category}</span
                >
              </div>
              <div class="d-flex justify-content-between align-items-start mb-3">
                <h1 id="namee" class="fw-bold display-5">${list[rundom].nam}</h1>
                <div class="d-flex gap-2">
                  <button class="btn btn-light rounded-circle shadow-sm btn-circle">
                    <i class="fa-solid fa-bookmark"></i>
                  </button>
                  <button class="btn btn-light rounded-circle shadow-sm btn-circle">
                    <i class="fa-solid fa-share-alt"></i>
                  </button>
                </div>
              </div>
              <p id="descriptionn" class="text-muted fs-5 mb-4">
                ${list[rundom].category}  ${list[rundom].description}
              </p>
              <div class="p-3 rounded-3 border-start border-5 border-danger ps-4 mb-4 d-flex gap-2 align-items-center">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <div>
                  <p class="m-0">Extended Preparation Time</p>
                  <p id="warningg" class="m-0">
                    ${list[rundom].warning}
                  </p>
                </div>
              </div>
              <ul class="nav nav-pills mb-4" id="pills-tab" role="tablist">
                <li class="nav-item"><button class="nav-link active rounded-0" data-bs-toggle="pill" data-bs-target="#ingredients"><i class="fa-solid fa-list-check"></i> Ingredients</button></li>
                <li class="nav-item"><button class="nav-link rounded-0" data-bs-toggle="pill" data-bs-target="#instructions"><i class="fa-solid fa-book-open"></i> Instructions</button></li>
                <li class="nav-item"><button class="nav-link rounded-0" data-bs-toggle="pill" data-bs-target="#nutrition"><i class="fa-solid fa-chart-pie"></i> Nutrition</button></li>
                <li class="nav-item"><button class="nav-link rounded-0" data-bs-toggle="pill" data-bs-target="#tips"><i class="fa-solid fa-lightbulb"></i> Chef's Tips</button></li>
              </ul>
              <div class="tab-content">
                <div class="tab-pane fade show active" id="ingredients">
                  <div class="bg-secondary rounded-3 p-4">
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg pNumber text-white rounded-circle d-flex align-items-center justify-content-center">1</div>
                      <p class="mb-0">${list[rundom].ingredients.lineOne}</p>
                    </div>
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg text-white pNumber rounded-circle d-flex align-items-center justify-content-center">2</div>
                      <p class="mb-0">${list[rundom].ingredients.lineTow}</p>
                    </div>
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg text-white pNumber rounded-circle d-flex align-items-center justify-content-center">3</div>
                      <p class="mb-0">${list[rundom].ingredients.lineThree}</p>
                    </div>
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg text-white pNumber rounded-circle d-flex align-items-center justify-content-center">4</div>
                      <p class="mb-0">${list[rundom].ingredients.lineFour}</p>
                    </div>
                  </div>
                </div>
                <div class="tab-pane fade" id="instructions">
                  <div class="bg-secondary rounded-3 p-4">
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg pNumber2 text-white rounded-3 d-flex align-items-center justify-content-center">1</div>
                      <p class="mb-0">${list[rundom].instructions.lineOne}</p>
                    </div>
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg text-white pNumber2 rounded-3 d-flex align-items-center justify-content-center">2</div>
                      <p class="mb-0">${list[rundom].instructions.lineTow}</p>
                    </div>
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg text-white pNumber2 rounded-3 d-flex align-items-center justify-content-center">3</div>
                      <p class="mb-0">${list[rundom].instructions.lineThree}</p>
                    </div>
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg text-white pNumber2 rounded-3 d-flex align-items-center justify-content-center">4</div>
                      <p class="mb-0">${list[rundom].instructions.lineFour}</p>
                    </div>
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg text-white pNumber2 rounded-3 d-flex align-items-center justify-content-center">5</div>
                      <p class="mb-0">${list[rundom].instructions.lineFive}</p>
                    </div>
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg text-white pNumber2 rounded-3 d-flex align-items-center justify-content-center">6</div>
                      <p class="mb-0">${list[rundom].instructions.lineSix}</p>
                    </div>
                  </div>
                </div>
                <div class="tab-pane fade" id="nutrition">
                  <div class="container">
                    <div class="row">
                      <div class="col-6">
                        <div class="d-flex justify-content-between bg-body-tertiary p-3 rounded-2 align-items-center">
                          <div><i class="fa-solid fa-fire fa-width-auto bg-warning-subtle p-2 rounded-2" style="color: #ff0000"></i> Calories</div>
                          <p id="calories" class="m-0">${list[rundom].nutrition.calories}</p>
                        </div>
                      </div>
                      <div class="col-6">
                        <div class="d-flex justify-content-between bg-body-tertiary p-3 rounded-2 align-items-center">
                          <div><i class="fa-solid fa-dumbbell fa-width-auto bg-warning-subtle p-2 rounded-2 text-primary"></i> Protein</div>
                          <p id="protein" class="m-0">${list[rundom].nutrition.protein}</p>
                        </div>
                      </div>
                      <div class="col-6">
                        <div class="d-flex justify-content-between bg-body-tertiary p-3 rounded-2 align-items-center">
                          <div><i class="fa-solid fa-wheat-awn fa-width-auto bg-warning-subtle p-2 rounded-2 text-primary"></i> Carbohydrates</div>
                          <p id="protein" class="m-0">${list[rundom].nutrition.carbs}</p>
                        </div>
                      </div>
                      <div class="col-6">
                        <div class="d-flex justify-content-between bg-body-tertiary p-3 rounded-2 align-items-center">
                          <div><i class="fa-solid fa-droplet fa-width-auto bg-warning-subtle p-2 rounded-2 text-primary"></i> Fat</div>
                          <p id="protein" class="m-0">${list[rundom].nutrition.fat}</p>
                        </div>
                      </div>
                      <div class="col-6">
                        <div class="d-flex justify-content-between bg-body-tertiary p-3 rounded-2 align-items-center">
                          <div><i class="fa-solid fa-seedling fa-width-auto bg-warning-subtle p-2 rounded-2 text-primary"></i> Fiber</div>
                          <p id="protein" class="m-0">${list[rundom].nutrition.fiber}</p>
                        </div>
                      </div>
                      <div class="col-6">
                        <div class="d-flex justify-content-between bg-body-tertiary p-3 rounded-2 align-items-center">
                          <div><i class="fa-solid fa-cube fa-width-auto bg-warning-subtle p-2 rounded-2 text-primary"></i> Sodium</div>
                          <p id="protein" class="m-0">${list[rundom].nutrition.sodium}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="tab-pane fade" id="tips">
                  <div class="bg-secondary border-2 border-start border-warning rounded-2 p-3 my-3">
                    <i class="fa fa-check-circle" aria-hidden="true"></i> ${list[rundom].tips.lineOne}
                  </div>
                  <div class="bg-secondary border-2 border-start border-warning rounded-2 p-3 my-3">
                    <i class="fa fa-check-circle" aria-hidden="true"></i> ${list[rundom].tips.lineTow}
                  </div>
                  <div class="bg-secondary border-2 border-start border-warning rounded-2 p-3 my-3">
                    <i class="fa fa-check-circle" aria-hidden="true"></i> ${list[rundom].tips.lineThree}
                  </div>
                  <div class="bg-secondary border-2 border-start border-warning rounded-2 p-3 my-3">
                    <i class="fa fa-check-circle" aria-hidden="true"></i> ${list[rundom].tips.lineFour}
                  </div>
                </div>
              </div>
              <button class="btn btn-danger mt-3" onclick="display()">
                <i class="fa-solid fa-repeat"></i> Try Another Recipe
              </button>
            </div>
          </div>
        </div>
      </div>`;
  document.getElementById("row").innerHTML = cartona;
  // list[rundom]
}

`<div class="card shadow-lg border-0 rounded-4 overflow-hidden">
        <div class="row g-0">
          <div class="col-lg-5">
            <img
              id="imgg"
              src="images/photo-1574071318508-1cdbab80d002.avif"
              class="w-100 h-100 object-fit-cover recipe-image position-relative"
              alt="Margherita Pizza"
            
            />
          </div>
          <div class="col-lg-7">
            <div class="p-4 p-lg-5 scrollable-content overflow-y-auto">
              <div class="d-flex gap-2 align-items-center mb-3">
                <span
                  id="difficultyy"
                  class="px-3 py-1 rounded-pill bg-secondary-subtle text-success small fw-semibold"
                  >${list[rundom].difficulty}</span
                >
                <span
                  id="categoryy"
                  class="px-3 py-1 rounded-pill bg-primary-subtle text-primary small fw-semibold"
                  >${list[rundom].category}</span
                >
              </div>
              <div class="d-flex justify-content-between align-items-start mb-3">
                <h1 id="namee" class="fw-bold display-5">Margherita Pizza</h1>
                <div class="d-flex gap-2">
                  <button class="btn btn-light rounded-circle shadow-sm btn-circle">
                    <i class="fa-solid fa-bookmark"></i>
                  </button>
                  <button class="btn btn-light rounded-circle shadow-sm btn-circle">
                    <i class="fa-solid fa-share-alt"></i>
                  </button>
                </div>
              </div>
              <p id="descriptionn" class="text-muted fs-5 mb-4">
                 ${list[rundom].category} ${list[rundom.description]}
              </p>
              <div class="p-3 rounded-3 border-start border-5 border-danger ps-4 mb-4 d-flex gap-2 align-items-center">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <div>
                  <p class="m-0">Extended Preparation Time</p>
                  <p id="warningg" class="m-0">
                    This recipe requires more than 45 minutes to prepare. Plan accordingly!
                  </p>
                </div>
              </div>
              <ul class="nav nav-pills mb-4" id="pills-tab" role="tablist">
                <li class="nav-item"><button class="nav-link active rounded-0" data-bs-toggle="pill" data-bs-target="#ingredients"><i class="fa-solid fa-list-check"></i> Ingredients</button></li>
                <li class="nav-item"><button class="nav-link rounded-0" data-bs-toggle="pill" data-bs-target="#instructions"><i class="fa-solid fa-book-open"></i> Instructions</button></li>
                <li class="nav-item"><button class="nav-link rounded-0" data-bs-toggle="pill" data-bs-target="#nutrition"><i class="fa-solid fa-chart-pie"></i> Nutrition</button></li>
                <li class="nav-item"><button class="nav-link rounded-0" data-bs-toggle="pill" data-bs-target="#tips"><i class="fa-solid fa-lightbulb"></i> Chef's Tips</button></li>
              </ul>
              <div class="tab-content">
                <div class="tab-pane fade show active" id="ingredients">
                  <div class="bg-secondary rounded-3 p-4">
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg pNumber text-white rounded-circle d-flex align-items-center justify-content-center">1</div>
                      <p class="mb-0">300g strong bread flour</p>
                    </div>
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg text-white pNumber rounded-circle d-flex align-items-center justify-content-center">2</div>
                      <p class="mb-0">200g crushed tomatoes</p>
                    </div>
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg text-white pNumber rounded-circle d-flex align-items-center justify-content-center">3</div>
                      <p class="mb-0">250g fresh mozzarella</p>
                    </div>
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg text-white pNumber rounded-circle d-flex align-items-center justify-content-center">4</div>
                      <p class="mb-0">Fresh basil leaves</p>
                    </div>
                  </div>
                </div>
                <div class="tab-pane fade" id="instructions">
                  <div class="bg-secondary rounded-3 p-4">
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg pNumber2 text-white rounded-3 d-flex align-items-center justify-content-center">1</div>
                      <p class="mb-0">Preheat oven to 250°C</p>
                    </div>
                    <div class="d-flex align-items-center gap-3 mb-3">
                      <div class="bg text-white pNumber2 rounded-3 d-flex align-items-center justify-content-center">2</div>
                      <p class="mb-0">Roll out the dough and add toppings</p>
                    </div>
                  </div>
                </div>
                <div class="tab-pane fade" id="nutrition">
                  <div class="container">
                    <div class="row">
                      <div class="col-6">
                        <div class="d-flex justify-content-between bg-body-tertiary p-3 rounded-2 align-items-center">
                          <div><i class="fa-solid fa-fire fa-width-auto bg-warning-subtle p-2 rounded-2" style="color: #ff0000"></i> Calories</div>
                          <p id="calories" class="m-0">580 kcal</p>
                        </div>
                      </div>
                      <div class="col-6">
                        <div class="d-flex justify-content-between bg-body-tertiary p-3 rounded-2 align-items-center">
                          <div><i class="fa-solid fa-dumbbell fa-width-auto bg-warning-subtle p-2 rounded-2 text-primary"></i> Protein</div>
                          <p id="protein" class="m-0">24g</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="tab-pane fade" id="tips">
                  <div class="bg-secondary border-2 border-start border-warning rounded-2 p-3 my-3">
                    <i class="fa fa-check-circle" aria-hidden="true"></i> Use a pizza stone for crispier crust
                  </div>
                  <div class="bg-secondary border-2 border-start border-warning rounded-2 p-3 my-3">
                    <i class="fa fa-check-circle" aria-hidden="true"></i> Add basil after baking
                  </div>
                </div>
              </div>
              <button class="btn btn-danger mt-3" onclick="display()">
                <i class="fa-solid fa-repeat"></i> Try Another Recipe
              </button>
            </div>
          </div>
        </div>
      </div>`;
