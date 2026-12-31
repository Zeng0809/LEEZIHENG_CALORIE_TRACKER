/* NutriScan AI — Curated Malaysian & Global Food Database (Approximate Estimates) */
window.NUTRISCAN_DATA = (function () {
  var FOOD_CATEGORIES = [
    "All",
    "Malaysian",
    "Protein",
    "Staples",
    "Beverages",
    "Fruits & Snacks",
    "Healthy Meals"
  ];

  var FOODS = [
    { id: "nasi-lemak-classic", name: "Nasi Lemak (Classic)", localName: "Nasi Lemak Biasa", category: "Malaysian", serving: "1 packet (260 g)", calories: 490, protein: 14, carbs: 62, fat: 20, priceRM: 4.5, source: "MyFCD (approx.)", tags: ["malaysian", "breakfast", "rice", "budget"], emoji: "🍛" },
    { id: "nasi-lemak-ayam", name: "Nasi Lemak with Ayam Goreng", localName: "Nasi Lemak Ayam Goreng", category: "Malaysian", serving: "1 plate (410 g)", calories: 780, protein: 34, carbs: 68, fat: 41, priceRM: 10.0, source: "MyFCD (approx.)", tags: ["malaysian", "fried", "rice", "high-protein"], emoji: "🍗" },
    { id: "roti-canai", name: "Roti Canai with Dhal", localName: "Roti Canai Kosong", category: "Malaysian", serving: "1 piece + dhal (120 g)", calories: 310, protein: 7, carbs: 42, fat: 13, priceRM: 2.5, source: "MyFCD (approx.)", tags: ["malaysian", "breakfast", "mamak", "budget"], emoji: "🫓" },
    { id: "roti-telur", name: "Roti Telur with Dhal", localName: "Roti Telur", category: "Malaysian", serving: "1 piece + dhal (175 g)", calories: 410, protein: 14, carbs: 44, fat: 20, priceRM: 4.0, source: "MyFCD (approx.)", tags: ["malaysian", "breakfast", "mamak", "egg", "budget"], emoji: "🥞" },
    { id: "chicken-rice", name: "Chicken Rice (Hainanese)", localName: "Nasi Ayam Hainan", category: "Malaysian", serving: "1 plate (350 g)", calories: 600, protein: 31, carbs: 66, fat: 23, priceRM: 8.5, source: "MyFCD (approx.)", tags: ["malaysian", "lunch", "high-protein", "rice", "budget"], emoji: "🍚" },
    { id: "nasi-goreng-egg", name: "Fried Rice with Egg", localName: "Nasi Goreng Telur", category: "Malaysian", serving: "1 plate (320 g)", calories: 550, protein: 15, carbs: 72, fat: 22, priceRM: 7.0, source: "MyFCD (approx.)", tags: ["malaysian", "rice", "egg", "lunch", "dinner", "budget"], emoji: "🍳" },
    { id: "nasi-goreng-kampung", name: "Nasi Goreng Kampung", localName: "Nasi Goreng Kampung", category: "Malaysian", serving: "1 plate (330 g)", calories: 590, protein: 18, carbs: 70, fat: 26, priceRM: 8.0, source: "MyFCD (approx.)", tags: ["malaysian", "spicy", "rice", "dinner", "budget"], emoji: "🌶️" },
    { id: "mee-goreng", name: "Mee Goreng", localName: "Mee Goreng Mamak", category: "Malaysian", serving: "1 plate (350 g)", calories: 620, protein: 19, carbs: 76, fat: 26, priceRM: 7.5, source: "MyFCD (approx.)", tags: ["malaysian", "mamak", "noodles", "dinner", "budget"], emoji: "🍜" },
    { id: "char-kuey-teow", name: "Char Kuey Teow", localName: "Char Kuey Teow", category: "Malaysian", serving: "1 plate (360 g)", calories: 740, protein: 23, carbs: 78, fat: 37, priceRM: 9.5, source: "MyFCD (approx.)", tags: ["malaysian", "noodles", "penang", "dinner"], emoji: "🍝" },
    { id: "chicken-satay", name: "Satay (Chicken, 5 sticks)", localName: "Satay Ayam", category: "Malaysian", serving: "5 sticks + sauce (165 g)", calories: 360, protein: 28, carbs: 16, fat: 20, priceRM: 9.0, source: "MyFCD (approx.)", tags: ["malaysian", "grilled", "high-protein", "budget"], emoji: "🍢" },
    { id: "beef-satay", name: "Satay (Beef, 5 sticks)", localName: "Satay Daging", category: "Malaysian", serving: "5 sticks + sauce (165 g)", calories: 390, protein: 26, carbs: 17, fat: 24, priceRM: 10.5, source: "MyFCD (approx.)", tags: ["malaysian", "grilled", "high-protein"], emoji: "🥩" },
    { id: "penang-laksa", name: "Penang Asam Laksa", localName: "Laksa Penang", category: "Malaysian", serving: "1 bowl (420 g)", calories: 390, protein: 18, carbs: 62, fat: 7, priceRM: 8.5, source: "MyFCD (approx.)", tags: ["malaysian", "lower-calorie", "noodles", "soup", "budget"], emoji: "🍲" },
    { id: "wan-tan-mee", name: "Wan Tan Mee (Dry)", localName: "Wan Tan Mee", category: "Malaysian", serving: "1 plate (310 g)", calories: 480, protein: 20, carbs: 64, fat: 15, priceRM: 8.5, source: "MyFCD (approx.)", tags: ["malaysian", "noodles", "budget"], emoji: "🥢" },
    { id: "thosai", name: "Thosai (Plain)", localName: "Thosai", category: "Malaysian", serving: "1 piece + chutney (135 g)", calories: 190, protein: 5, carbs: 34, fat: 4, priceRM: 3.0, source: "MyFCD (approx.)", tags: ["malaysian", "breakfast", "lower-calorie", "mamak", "budget"], emoji: "🌮" },
    { id: "chapati", name: "Chapati with Dhal", localName: "Chapati", category: "Malaysian", serving: "1 piece + dhal (120 g)", calories: 210, protein: 7, carbs: 33, fat: 5, priceRM: 3.0, source: "MyFCD (approx.)", tags: ["malaysian", "breakfast", "fiber", "budget"], emoji: "🥙" },
    { id: "ikan-bakar", name: "Ikan Bakar (Grilled Fish)", localName: "Ikan Kembung Bakar", category: "Malaysian", serving: "1 medium fish (150 g)", calories: 230, protein: 31, carbs: 4, fat: 10, priceRM: 8.5, source: "MyFCD (approx.)", tags: ["malaysian", "high-protein", "low-carb", "dinner", "budget"], emoji: "🐟" },
    { id: "ayam-rendang", name: "Chicken Rendang", localName: "Ayam Rendang", category: "Malaysian", serving: "2 pieces (180 g)", calories: 380, protein: 28, carbs: 12, fat: 24, priceRM: 9.0, source: "MyFCD (approx.)", tags: ["malaysian", "high-protein", "dinner"], emoji: "🥘" },
    { id: "nasi-kerabu", name: "Nasi Kerabu (Grilled Chicken)", localName: "Nasi Kerabu Ayam Percik", category: "Malaysian", serving: "1 plate (380 g)", calories: 520, protein: 30, carbs: 62, fat: 16, priceRM: 9.5, source: "MyFCD (approx.)", tags: ["malaysian", "high-protein", "budget"], emoji: "🥗" },
    { id: "tandoori-chicken", name: "Tandoori Chicken (Quarter)", localName: "Ayam Tandoori", category: "Malaysian", serving: "1 quarter piece (180 g)", calories: 260, protein: 35, carbs: 5, fat: 11, priceRM: 9.0, source: "MyFCD (approx.)", tags: ["malaysian", "mamak", "high-protein", "low-carb", "dinner", "budget"], emoji: "🍖" },
    { id: "boiled-eggs", name: "Boiled Eggs", localName: "Telur Rebus", category: "Protein", serving: "2 large eggs (100 g)", calories: 155, protein: 13, carbs: 1.1, fat: 11, priceRM: 1.6, source: "USDA (approx.)", tags: ["protein", "egg", "breakfast", "snack", "budget"], emoji: "🥚" },
    { id: "soft-boiled-eggs", name: "Soft-Boiled Eggs (Kopitiam)", localName: "Telur Separuh Masak", category: "Protein", serving: "2 eggs (100 g)", calories: 150, protein: 13, carbs: 1, fat: 10, priceRM: 3.2, source: "MyFCD (approx.)", tags: ["malaysian", "breakfast", "egg", "budget"], emoji: "🍳" },
    { id: "chicken-breast", name: "Chicken Breast (Grilled)", localName: "Dada Ayam Panggang", category: "Protein", serving: "150 g cooked", calories: 248, protein: 46, carbs: 0, fat: 5.4, priceRM: 6.5, source: "USDA (approx.)", tags: ["high-protein", "lean", "low-carb", "dinner", "budget"], emoji: "🍗" },
    { id: "protein-shake", name: "Whey Protein Shake", localName: "Protein Shake", category: "Protein", serving: "1 scoop + water (300 ml)", calories: 120, protein: 24, carbs: 3, fat: 1.5, priceRM: 5.5, source: "Label avg. (approx.)", tags: ["high-protein", "snack", "budget"], emoji: "🥤" },
    { id: "salmon-fillet", name: "Grilled Salmon Fillet", localName: "Ikan Salmon Panggang", category: "Protein", serving: "150 g cooked", calories: 310, protein: 34, carbs: 0, fat: 18, priceRM: 18.0, source: "USDA (approx.)", tags: ["high-protein", "omega-3", "low-carb", "dinner"], emoji: "🍣" },
    { id: "tuna-can", name: "Tuna in Water (Drained)", localName: "Tuna Dalam Air", category: "Protein", serving: "1 small can (110 g)", calories: 128, protein: 28, carbs: 0, fat: 1.1, priceRM: 6.0, source: "USDA (approx.)", tags: ["high-protein", "lean", "budget", "snack"], emoji: "🥫" },
    { id: "steamed-rice", name: "Rice (Steamed White)", localName: "Nasi Putih", category: "Staples", serving: "1 bowl (150 g)", calories: 195, protein: 4, carbs: 42, fat: 0.4, priceRM: 2.0, source: "USDA (approx.)", tags: ["rice", "staple", "budget"], emoji: "🍚" },
    { id: "brown-rice", name: "Brown Rice (Steamed)", localName: "Nasi Beras Perang", category: "Staples", serving: "1 bowl (150 g)", calories: 185, protein: 4, carbs: 38, fat: 1.5, priceRM: 3.0, source: "USDA (approx.)", tags: ["rice", "fiber", "staple"], emoji: "🌾" },
    { id: "oatmeal", name: "Rolled Oats (Cooked)", localName: "Oat", category: "Staples", serving: "1 bowl (240 g)", calories: 165, protein: 6, carbs: 28, fat: 3.5, priceRM: 2.2, source: "USDA (approx.)", tags: ["breakfast", "fiber", "budget"], emoji: "🥣" },
    { id: "wholemeal-bread", name: "Wholemeal Bread", localName: "Roti Gandum Penuh", category: "Staples", serving: "2 slices (60 g)", calories: 150, protein: 6, carbs: 26, fat: 2.2, priceRM: 1.2, source: "USDA (approx.)", tags: ["breakfast", "fiber", "budget"], emoji: "🍞" },
    { id: "milo", name: "Milo (Iced, Standard)", localName: "Milo Ais", category: "Beverages", serving: "1 cup (300 ml)", calories: 210, protein: 6, carbs: 33, fat: 6, priceRM: 3.5, source: "MyFCD (approx.)", tags: ["malaysian", "beverage", "sweet"], emoji: "🧋" },
    { id: "teh-tarik", name: "Teh Tarik", localName: "Teh Tarik Standard", category: "Beverages", serving: "1 mug (250 ml)", calories: 175, protein: 4, carbs: 27, fat: 5.5, priceRM: 2.5, source: "MyFCD (approx.)", tags: ["malaysian", "beverage", "mamak", "sweet"], emoji: "☕" },
    { id: "teh-o-kosong", name: "Teh O Ais Kosong", localName: "Teh O Ais Kosong", category: "Beverages", serving: "1 glass (300 ml)", calories: 5, protein: 0, carbs: 1, fat: 0, priceRM: 1.8, source: "MyFCD (approx.)", tags: ["malaysian", "beverage", "zero-cal"], emoji: "🧊" },
    { id: "kopi-o-kosong", name: "Kopi O Kosong", localName: "Kopi O Kosong", category: "Beverages", serving: "1 cup (240 ml)", calories: 5, protein: 0, carbs: 1, fat: 0, priceRM: 2.0, source: "MyFCD (approx.)", tags: ["malaysian", "beverage", "zero-cal"], emoji: "☕" },
    { id: "greek-yogurt", name: "Plain Greek Yogurt", localName: "Yogurt Yunani", category: "Fruits & Snacks", serving: "1 tub (170 g)", calories: 100, protein: 17, carbs: 6, fat: 0.7, priceRM: 6.5, source: "USDA (approx.)", tags: ["high-protein", "snack"], emoji: "🥛" },
    { id: "banana", name: "Banana (Medium)", localName: "Pisang", category: "Fruits & Snacks", serving: "1 medium (118 g)", calories: 105, protein: 1.3, carbs: 27, fat: 0.4, priceRM: 1.2, source: "USDA (approx.)", tags: ["fruit", "snack", "budget"], emoji: "🍌" },
    { id: "apple", name: "Apple (Medium)", localName: "Epal", category: "Fruits & Snacks", serving: "1 medium (182 g)", calories: 95, protein: 0.5, carbs: 25, fat: 0.3, priceRM: 2.0, source: "USDA (approx.)", tags: ["fruit", "snack", "fiber", "budget"], emoji: "🍎" },
    { id: "mixed-nuts", name: "Mixed Roasted Nuts", localName: "Kacang Campur", category: "Fruits & Snacks", serving: "1 handful (30 g)", calories: 180, protein: 5, carbs: 7, fat: 15, priceRM: 3.5, source: "USDA (approx.)", tags: ["snack", "healthy-fat"], emoji: "🥜" },
    { id: "tofu-stir-fry", name: "Tofu & Veg Stir-Fry", localName: "Tauhu Goreng Sayur", category: "Healthy Meals", serving: "1 bowl (260 g)", calories: 240, protein: 17, carbs: 16, fat: 12, priceRM: 6.5, source: "MyFCD (approx.)", tags: ["vegetarian", "high-protein", "dinner", "budget"], emoji: "🥦" },
    { id: "grilled-chicken-salad", name: "Grilled Chicken Salad Bowl", localName: "Salad Ayam Panggang", category: "Healthy Meals", serving: "1 bowl (320 g)", calories: 380, protein: 36, carbs: 22, fat: 15, priceRM: 14.0, source: "USDA (approx.)", tags: ["high-protein", "lower-calorie", "lunch", "dinner"], emoji: "🥗" }
  ];

  var SCAN_SAMPLES = {
    "fried-rice-egg": {
      label: "Fried Rice w/ Egg",
      emoji: "🍳",
      foodName: "Fried Rice with Egg",
      portion: "1 regular plate (~320 g)",
      calories: 550, protein: 15, carbs: 72, fat: 22,
      confidence: "medium",
      notes: "Estimated from typical Malaysian Nasi Goreng Telur portion. Cooking oil can vary total calories by ±80–120 kcal.",
      items: [
        { id: "i1", name: "Stir-fried white rice", portion: "1.5 cups (~230 g)", calories: 350, protein: 6, carbs: 68, fat: 6, included: true },
        { id: "i2", name: "Fried egg (telur mata)", portion: "1 large egg (~55 g)", calories: 110, protein: 7, carbs: 1, fat: 8.5, included: true },
        { id: "i3", name: "Cooking oil & seasoning", portion: "~1 tbsp absorbed", calories: 90, protein: 2, carbs: 3, fat: 7.5, included: true }
      ]
    },
    "nasi-lemak": {
      label: "Nasi Lemak",
      emoji: "🍛",
      foodName: "Nasi Lemak (Classic)",
      portion: "1 packet (~260 g)",
      calories: 490, protein: 14, carbs: 62, fat: 20,
      confidence: "medium",
      notes: "Includes coconut milk rice, sambal ikan bilis, half egg, anchovies & peanuts. Add extra if paired with fried chicken.",
      items: [
        { id: "n1", name: "Coconut milk rice", portion: "1 cup (~170 g)", calories: 300, protein: 5, carbs: 51, fat: 8, included: true },
        { id: "n2", name: "Sambal ikan bilis", portion: "2 tbsp (~40 g)", calories: 75, protein: 3, carbs: 7, fat: 4, included: true },
        { id: "n3", name: "Hard-boiled egg (half)", portion: "0.5 egg", calories: 40, protein: 3.2, carbs: 0.3, fat: 2.8, included: true },
        { id: "n4", name: "Anchovies & peanuts", portion: "small garnish (~20 g)", calories: 75, protein: 2.8, carbs: 3.7, fat: 5.2, included: true }
      ]
    },
    "chicken-rice": {
      label: "Chicken Rice",
      emoji: "🍚",
      foodName: "Hainanese Chicken Rice",
      portion: "1 plate (~350 g)",
      calories: 600, protein: 31, carbs: 66, fat: 23,
      confidence: "medium",
      notes: "Includes fragrant oil rice and chicken with skin. Skinless breast lowers fat by ~8–10 g.",
      items: [
        { id: "c1", name: "Fragrant chicken rice", portion: "1.25 cups (~200 g)", calories: 340, protein: 6, carbs: 62, fat: 7, included: true },
        { id: "c2", name: "Poached chicken (with skin)", portion: "120 g cooked", calories: 230, protein: 24, carbs: 0, fat: 15, included: true },
        { id: "c3", name: "Chili, ginger & soy sauce", portion: "2 tbsp", calories: 30, protein: 1, carbs: 4, fat: 1, included: true }
      ]
    },
    "roti-canai": {
      label: "Roti Canai",
      emoji: "🫓",
      foodName: "Roti Canai with Dhal",
      portion: "1 piece + dhal (~120 g)",
      calories: 310, protein: 7, carbs: 42, fat: 13,
      confidence: "medium",
      notes: "Griddle oil/ghee varies between stalls. Use serving multiplier if you ate 2 pieces.",
      items: [
        { id: "r1", name: "Roti canai flatbread", portion: "1 piece (~80 g)", calories: 255, protein: 4.5, carbs: 33, fat: 11.5, included: true },
        { id: "r2", name: "Lentil dhal gravy", portion: "3 tbsp (~40 g)", calories: 55, protein: 2.5, carbs: 9, fat: 1.5, included: true }
      ]
    },
    "chicken-salad": {
      label: "Chicken Salad",
      emoji: "🥗",
      foodName: "Grilled Chicken Salad Bowl",
      portion: "1 large bowl (~320 g)",
      calories: 380, protein: 36, carbs: 22, fat: 15,
      confidence: "high",
      notes: "High-protein bowl. Dressing volume causes the biggest calorie variance — adjust if extra sauce was used.",
      items: [
        { id: "s1", name: "Grilled chicken breast", portion: "120 g sliced", calories: 198, protein: 34, carbs: 0, fat: 4.3, included: true },
        { id: "s2", name: "Mixed greens & veg", portion: "160 g", calories: 62, protein: 2, carbs: 13, fat: 0.7, included: true },
        { id: "s3", name: "Vinaigrette & seeds", portion: "2 tbsp", calories: 120, protein: 0, carbs: 9, fat: 10, included: true }
      ]
    }
  };

  var ACTIVITY_FACTORS = {
    sedentary: { factor: 1.2, label: "Sedentary", desc: "Desk job, minimal movement" },
    light: { factor: 1.375, label: "Lightly active", desc: "Light exercise 1–3 days/week" },
    moderate: { factor: 1.55, label: "Moderately active", desc: "Moderate workouts 3–5 days/week" },
    active: { factor: 1.725, label: "Very active", desc: "Hard workouts 6–7 days/week" },
    very_active: { factor: 1.9, label: "Extra active", desc: "Physical job or athlete" }
  };

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function offsetISO(iso, delta) {
    var p = iso.split("-").map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + delta);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function createDemoSeed() {
    var t = todayISO();
    var mk = function (id, daysAgo, meal, name, portion, cal, pro, carb, fat, source) {
      return {
        id: id,
        date: offsetISO(t, -daysAgo),
        meal: meal,
        name: name,
        portion: portion,
        multiplier: 1,
        calories: cal,
        protein: pro,
        carbs: carb,
        fat: fat,
        source: source || "database"
      };
    };

    return {
      profile: {
        name: "Alex Tan",
        age: 27,
        gender: "male",
        heightCm: 175,
        currentWeightKg: 74.2,
        targetWeightKg: 69.0,
        activityLevel: "moderate",
        exerciseFrequency: 4,
        fitnessGoal: "lose_weight",
        onboardingCompleted: true
      },
      entries: [
        // Today = 1,450 kcal total!
        mk("s1", 0, "breakfast", "Soft-Boiled Eggs & Wholemeal Toast", "2 eggs + 2 slices", 300, 19, 27, 12.2, "database"),
        mk("s2", 0, "breakfast", "Kopi O Kosong", "1 cup (240 ml)", 5, 0, 1, 0, "database"),
        mk("s3", 0, "lunch", "Fried Rice with Egg", "1 plate (320 g)", 550, 15, 72, 22, "ai_scan"),
        mk("s4", 0, "snacks", "Plain Greek Yogurt & Banana", "1 tub + 1 banana", 205, 18.3, 33, 1.1, "database"),
        mk("s5", 0, "dinner", "Ikan Bakar (Grilled Fish) & Rice", "1 fish + 0.8 bowl", 390, 34, 38, 10.3, "database"),
        // Yesterday
        mk("y1", 1, "breakfast", "Roti Telur with Dhal", "1 piece + dhal", 410, 14, 44, 20, "database"),
        mk("y2", 1, "lunch", "Chicken Rice (Hainanese)", "1 plate", 600, 31, 66, 23, "ai_scan"),
        mk("y3", 1, "snacks", "Whey Protein Shake", "1 scoop + water", 120, 24, 3, 1.5, "database"),
        mk("y4", 1, "dinner", "Tandoori Chicken & Chapati", "1 quarter + 1 chapati", 470, 42, 38, 16, "database"),
        // Past week
        mk("d2a", 2, "breakfast", "Rolled Oats & Boiled Eggs", "1 bowl + 2 eggs", 320, 19, 29, 14.5, "database"),
        mk("d2b", 2, "lunch", "Penang Asam Laksa", "1 bowl", 390, 18, 62, 7, "database"),
        mk("d2c", 2, "dinner", "Grilled Chicken Breast & Brown Rice", "150 g + 1 bowl", 433, 50, 38, 6.9, "ai_scan"),
        mk("d2d", 2, "snacks", "Mixed Roasted Nuts", "30 g handful", 180, 5, 7, 15, "database"),
        mk("d3a", 3, "breakfast", "Nasi Lemak (Classic)", "1 packet", 490, 14, 62, 20, "ai_scan"),
        mk("d3b", 3, "lunch", "Tofu & Veg Stir-Fry + Rice", "1 bowl + rice", 435, 21, 58, 12.4, "database"),
        mk("d3c", 3, "snacks", "Teh Tarik", "1 mug", 175, 4, 27, 5.5, "database"),
        mk("d3d", 3, "dinner", "Grilled Salmon Fillet & Salad", "150 g + greens", 420, 37, 12, 24, "database"),
        mk("d4a", 4, "breakfast", "Thosai (Plain) & Boiled Eggs", "1 piece + 2 eggs", 345, 18, 35, 15, "database"),
        mk("d4b", 4, "lunch", "Nasi Goreng Kampung", "1 plate", 590, 18, 70, 26, "database"),
        mk("d4c", 4, "snacks", "Apple & Protein Shake", "1 apple + 1 scoop", 215, 24.5, 28, 1.8, "database"),
        mk("d4d", 4, "dinner", "Satay (Chicken, 5 sticks)", "5 sticks + sauce", 360, 28, 16, 20, "database"),
        mk("d5a", 5, "breakfast", "Wholemeal Bread & Boiled Eggs", "2 slices + 2 eggs", 305, 19, 27, 13.2, "database"),
        mk("d5b", 5, "lunch", "Char Kuey Teow", "1 plate", 740, 23, 78, 37, "ai_scan"),
        mk("d5c", 5, "dinner", "Grilled Chicken Salad Bowl", "1 bowl", 380, 36, 22, 15, "database"),
        mk("d6a", 6, "breakfast", "Rolled Oats & Banana", "1 bowl + 1 banana", 270, 7.3, 55, 3.9, "database"),
        mk("d6b", 6, "lunch", "Nasi Kerabu (Grilled Chicken)", "1 plate", 520, 30, 62, 16, "database"),
        mk("d6c", 6, "snacks", "Tuna in Water (Drained)", "1 small can", 128, 28, 0, 1.1, "database"),
        mk("d6d", 6, "dinner", "Mee Goreng", "1 plate", 620, 19, 76, 26, "database"),
        // Earlier month samples
        mk("m1", 10, "lunch", "Daily Intake Sample", "full day", 1840, 118, 198, 62, "manual"),
        mk("m2", 14, "lunch", "Daily Intake Sample", "full day", 1980, 126, 210, 66, "manual"),
        mk("m3", 18, "lunch", "Daily Intake Sample", "full day", 2120, 132, 230, 70, "manual"),
        mk("m4", 22, "lunch", "Daily Intake Sample", "full day", 1910, 120, 204, 65, "manual"),
        mk("m5", 26, "lunch", "Daily Intake Sample", "full day", 2040, 125, 220, 68, "manual")
      ],
      weights: [
        { id: "w1", date: offsetISO(t, -35), kg: 76.8, note: "Starting weight" },
        { id: "w2", date: offsetISO(t, -28), kg: 76.2, note: "Consistent walking" },
        { id: "w3", date: offsetISO(t, -21), kg: 75.8, note: "Cut sugary drinks" },
        { id: "w4", date: offsetISO(t, -14), kg: 75.1, note: "Added strength training" },
        { id: "w5", date: offsetISO(t, -7), kg: 74.6, note: "Morning weigh-in" },
        { id: "w6", date: t, kg: 74.2, note: "Feeling energized!" }
      ],
      dailyMeta: (function () {
        var o = {};
        o[t] = { burned: 320, waterMl: 1750 };
        o[offsetISO(t, -1)] = { burned: 410, waterMl: 2250 };
        o[offsetISO(t, -2)] = { burned: 280, waterMl: 2000 };
        o[offsetISO(t, -3)] = { burned: 500, waterMl: 2500 };
        return o;
      })()
    };
  }

  return {
    FOOD_CATEGORIES: FOOD_CATEGORIES,
    FOODS: FOODS,
    SCAN_SAMPLES: SCAN_SAMPLES,
    ACTIVITY_FACTORS: ACTIVITY_FACTORS,
    todayISO: todayISO,
    offsetISO: offsetISO,
    createDemoSeed: createDemoSeed
  };
})();
