const departments = [
  { emoji: "🥦", name: "Vegetables" },
  { emoji: "🍎", name: "Fruit" },
  { emoji: "🥩", name: "Meat" },
  { emoji: "🐟", name: "Seafood" },
  { emoji: "🥛", name: "Dairy" },
  { emoji: "🍞", name: "Bakery" },
  { emoji: "🍚", name: "Pantry" },
  { emoji: "🧃", name: "Drinks" },
];

const products = [
  { emoji: "🥕", name: "Carrots 1kg", dept: "Vegetables", price: 1.2, origin: "Egypt, Fayoum", aisle: "A1",
    text: "Crunchy, orange and judgmental. Studies say they help you see in the dark. Our study was one guy named Hany." },
  { emoji: "🍅", name: "Tomatoes 1kg", dept: "Vegetables", price: 2.0, origin: "Egypt, Beheira", aisle: "A1",
    text: "Technically a fruit, legally a vegetable, emotionally a salad. Do not put in the fridge or an uncle will yell at you." },
  { emoji: "🥒", name: "Cucumbers 1kg", dept: "Vegetables", price: 1.5, origin: "Egypt, Giza", aisle: "A1",
    text: "Stays cool under pressure. Also the only thing in the mall that is calm." },
  { emoji: "🧅", name: "Onions 1kg", dept: "Vegetables", price: 0.9, origin: "Egypt, Minya", aisle: "A2",
    text: "Guaranteed to make you cry, which is cheaper than therapy. Peel at your own risk." },
  { emoji: "🥔", name: "Potatoes 2kg", dept: "Vegetables", price: 2.4, origin: "Egypt, Menoufia", aisle: "A2",
    text: "Can become fries, chips, mash or a couch. We recommend not the couch." },
  { emoji: "🥬", name: "Lettuce", dept: "Vegetables", price: 1.1, origin: "Egypt, Qalyubia", aisle: "A1",
    text: "Leafy, crisp, and knows everything about everyone in the salad." },
  { emoji: "🌶️", name: "Hot Peppers 250g", dept: "Vegetables", price: 0.8, origin: "Egypt, Fayoum", aisle: "A3",
    text: "Warning: label says mild. Label is lying. Keep milk nearby." },
  { emoji: "🥦", name: "Broccoli", dept: "Vegetables", price: 1.6, origin: "Egypt, Beheira", aisle: "A3",
    text: "A tiny tree for people who are scared of real trees. Kids hate it, kids are wrong." },
  { emoji: "🍆", name: "Eggplant 1kg", dept: "Vegetables", price: 1.4, origin: "Egypt, Giza", aisle: "A2",
    text: "Purple. Yes we noticed. No it is not the joke button." },
  { emoji: "🌽", name: "Corn x3", dept: "Vegetables", price: 1.5, origin: "Egypt, Sharqia", aisle: "A3",
    text: "Has ears but refuses to listen. Great grilled by the road." },
  { emoji: "🧄", name: "Garlic 250g", dept: "Vegetables", price: 1.0, origin: "Egypt, Beni Suef", aisle: "A2",
    text: "Keeps vampires away and also coworkers." },
  { emoji: "🍋", name: "Lemons 1kg", dept: "Fruit", price: 1.8, origin: "Egypt, Ismailia", aisle: "B1",
    text: "When life gives you these, you still have to pay us." },
  { emoji: "🍎", name: "Apples 1kg", dept: "Fruit", price: 2.5, origin: "Lebanon", aisle: "B1",
    text: "One a day keeps the doctor away. Does not work on teachers." },
  { emoji: "🍌", name: "Bananas 1kg", dept: "Fruit", price: 1.3, origin: "Egypt, Qalyubia", aisle: "B1",
    text: "Slippery deal. Comes in its own wrapper, very eco." },
  { emoji: "🍉", name: "Watermelon (whole)", dept: "Fruit", price: 4.0, origin: "Egypt, Nubaria", aisle: "B2",
    text: "90% water, 10% regret when you carry it home. Knock on it. It will not answer." },
  { emoji: "🍓", name: "Strawberries 500g", dept: "Fruit", price: 3.2, origin: "Egypt, Qalyubia", aisle: "B2",
    text: "Red, proud, and gone in 4 minutes." },
  { emoji: "🍇", name: "Grapes 1kg", dept: "Fruit", price: 2.9, origin: "Egypt, Beheira", aisle: "B2",
    text: "Tiny round snacks that cost more when they become raisins." },
  { emoji: "🍊", name: "Oranges 1kg", dept: "Fruit", price: 1.4, origin: "Egypt, Beheira", aisle: "B1",
    text: "Orange is the color and the fruit. We checked." },
  { emoji: "🥭", name: "Mango 1kg", dept: "Fruit", price: 3.5, origin: "Egypt, Ismailia", aisle: "B3",
    text: "The king of fruits. Will ruin your shirt like a king." },
  { emoji: "🍍", name: "Pineapple", dept: "Fruit", price: 2.8, origin: "Imported", aisle: "B3",
    text: "Has a crown but no kingdom. Yes it belongs on pizza, do not start." },
  { emoji: "🍗", name: "Chicken 1kg", dept: "Meat", price: 5.5, origin: "Local farm", aisle: "C1",
    text: "Crossed the road. Now it is here. The road was a mistake." },
  { emoji: "🥩", name: "Beef Steak 1kg", dept: "Meat", price: 12.0, origin: "Brazil", aisle: "C1",
    text: "Medium rare, well done, or the way your mom makes it, which is \"until it is brown\"." },
  { emoji: "🐑", name: "Lamb 1kg", dept: "Meat", price: 11.0, origin: "Local farm", aisle: "C2",
    text: "Baa-gain of the week. Very polite sheep." },
  { emoji: "🍖", name: "Beef Ribs 1kg", dept: "Meat", price: 9.5, origin: "Brazil", aisle: "C2",
    text: "Great for people who like eating with their whole face." },
  { emoji: "🌭", name: "Sausages x10", dept: "Meat", price: 4.0, origin: "Local", aisle: "C3",
    text: "Nobody knows what is inside. Everybody loves it. Do not ask." },
  { emoji: "🥓", name: "Turkey Slices 200g", dept: "Meat", price: 2.6, origin: "Local", aisle: "C3",
    text: "Thin as your excuses for skipping the gym." },
  { emoji: "🐟", name: "Fresh Fish 1kg", dept: "Seafood", price: 7.0, origin: "Red Sea", aisle: "D1",
    text: "Caught by someone, we are told. Smells like the sea, as promised." },
  { emoji: "🦐", name: "Shrimp 500g", dept: "Seafood", price: 6.5, origin: "Suez", aisle: "D1",
    text: "Small, loud, expensive. Like a cousin at a wedding." },
  { emoji: "🦑", name: "Calamari 500g", dept: "Seafood", price: 5.8, origin: "Alexandria", aisle: "D2",
    text: "Rings of joy. Tentacles of mild concern." },
  { emoji: "🥫", name: "Tuna Can", dept: "Seafood", price: 1.2, origin: "Imported", aisle: "D2",
    text: "The fish that gave up its job in the ocean for a can. A true career change." },
  { emoji: "🥛", name: "Milk 1L", dept: "Dairy", price: 1.0, origin: "Local", aisle: "E1",
    text: "Moo-ved to aisle E1. Bones thank you, the cat thanks you more." },
  { emoji: "🧀", name: "White Cheese 250g", dept: "Dairy", price: 3.0, origin: "Domiati", aisle: "E1",
    text: "Salty, soft, goes on everything. Breakfast hero." },
  { emoji: "🥚", name: "Eggs x12", dept: "Dairy", price: 2.6, origin: "Local farm", aisle: "E2",
    text: "Do not count them before they hatch. We do not sell the ones that hatch." },
  { emoji: "🧈", name: "Butter 200g", dept: "Dairy", price: 2.2, origin: "Local", aisle: "E2",
    text: "Makes everything better and every doctor nervous." },
  { emoji: "🍦", name: "Yogurt 500g", dept: "Dairy", price: 1.1, origin: "Local", aisle: "E1",
    text: "Alive, helpful, and cultured. Better than most of us." },
  { emoji: "🍞", name: "Fresh Bread x5", dept: "Bakery", price: 0.5, origin: "Our oven", aisle: "F1",
    text: "Still warm. Sold out in 20 minutes. If you see it late you are too late." },
  { emoji: "🥐", name: "Croissants x4", dept: "Bakery", price: 2.8, origin: "Our oven", aisle: "F1",
    text: "Flaky like your friends on Friday night." },
  { emoji: "🍰", name: "Cake Slice", dept: "Bakery", price: 1.9, origin: "Our oven", aisle: "F2",
    text: "The cake is not a lie. The cake is a slice." },
  { emoji: "🍩", name: "Donuts x6", dept: "Bakery", price: 3.0, origin: "Our oven", aisle: "F2",
    text: "A hole lot of happiness. Sorry. Not sorry." },
  { emoji: "🍪", name: "Cookies 300g", dept: "Bakery", price: 1.8, origin: "Our oven", aisle: "F2",
    text: "The lid never stays on this jar. We tried." },
  { emoji: "🍚", name: "Rice 2kg", dept: "Pantry", price: 3.5, origin: "Egypt, Kafr El-Sheikh", aisle: "G1",
    text: "Grains of truth. Do not wash it 7 times, nobody has the time." },
  { emoji: "🍝", name: "Pasta 500g", dept: "Pantry", price: 1.2, origin: "Local", aisle: "G1",
    text: "Penne for your thoughts, spaghetti for your problems." },
  { emoji: "🫒", name: "Olive Oil 1L", dept: "Pantry", price: 8.0, origin: "Sinai", aisle: "G2",
    text: "Slick prices, slick salesman. Pairs well with bread and bad decisions." },
  { emoji: "🧂", name: "Salt 1kg", dept: "Pantry", price: 0.4, origin: "Local", aisle: "G2",
    text: "Add a pinch. Not three pinches like last time." },
  { emoji: "🍯", name: "Honey 500g", dept: "Pantry", price: 4.5, origin: "Local bees", aisle: "G3",
    text: "Made by bees who work harder than you do." },
  { emoji: "🫘", name: "Lentils 1kg", dept: "Pantry", price: 1.6, origin: "Local", aisle: "G1",
    text: "Makes the best soup and a quiet evening after." },
  { emoji: "🍫", name: "Chocolate Bar", dept: "Pantry", price: 0.8, origin: "Imported", aisle: "G3",
    text: "Sold with a warning: you will eat it before you reach the car." },
  { emoji: "🥜", name: "Peanuts 250g", dept: "Pantry", price: 1.1, origin: "Local", aisle: "G3",
    text: "Technically beans. Legally nuts. Socially a snack." },
  { emoji: "🥫", name: "Beans Can (Ful)", dept: "Pantry", price: 0.9, origin: "Local", aisle: "G1",
    text: "The national breakfast. Opens with the little ring, mostly." },
  { emoji: "🧃", name: "Orange Juice 1L", dept: "Drinks", price: 2.2, origin: "Local", aisle: "H1",
    text: "Pulp fiction. 100% juice, 0% oranges you can see." },
  { emoji: "🧋", name: "Iced Tea 500ml", dept: "Drinks", price: 0.9, origin: "Local", aisle: "H1",
    text: "Tastes like a summer you have not had yet." },
  { emoji: "☕", name: "Coffee 250g", dept: "Drinks", price: 4.0, origin: "Imported", aisle: "H2",
    text: "Without this, the mall closes at 8:01." },
  { emoji: "🫖", name: "Tea 100 bags", dept: "Drinks", price: 2.5, origin: "Local", aisle: "H2",
    text: "Strong, black, and served with sugar and opinions." },
  { emoji: "💧", name: "Water 6 x 1.5L", dept: "Drinks", price: 1.5, origin: "Local", aisle: "H3",
    text: "Wet. That is all. Fancy water not found here." },
  { emoji: "🥤", name: "Cola 2L", dept: "Drinks", price: 1.3, origin: "Imported", aisle: "H3",
    text: "Bubbly and bad for you. A true friend." },
];

const freshness = ["Very fresh", "Fresh-ish", "Ask Hany", "Fresh from the future"];

const searchBox = document.getElementById("search");
const deptFilter = document.getElementById("department");
const sortBox = document.getElementById("sort");
const productGrid = document.getElementById("products");
const deptGrid = document.getElementById("departments");
const countLabel = document.getElementById("count");
const cartLabel = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout");
const purpleBtn = document.getElementById("purple-btn");

let cart = [];

function money(n) {
  return "$" + n.toFixed(2);
}

function stars(i) {
  const full = 3 + (i % 3);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function productCard(p, i) {
  return `
    <div class="card">
      <div class="emoji">${p.emoji}</div>
      <h3>${p.name}</h3>
      <span class="badge">${p.dept}</span>
      <span class="badge">Aisle ${p.aisle}</span>
      <p>${p.text}</p>
      <p class="small">
        Origin: ${p.origin}<br>
        Freshness: ${freshness[i % 4]}<br>
        Rating: ${stars(i)}
      </p>
      <p class="price">${money(p.price)} <button class="add" data-index="${i}">Add</button></p>
    </div>`;
}

function showProducts() {
  const text = searchBox.value.toLowerCase();
  const dept = deptFilter.value;

  let list = products
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => !dept || p.dept === dept)
    .filter(({ p }) => (p.name + " " + p.text).toLowerCase().includes(text));

  if (sortBox.value === "price") {
    list.sort((a, b) => a.p.price - b.p.price);
  }

  productGrid.innerHTML = list.length
    ? list.map(({ p, i }) => productCard(p, i)).join("")
    : "<p>Nothing found. Maybe it was eaten.</p>";
  countLabel.textContent = list.length + " items";
}

function showCart() {
  const total = cart.reduce((sum, i) => sum + products[i].price, 0);
  cartLabel.textContent = "🛒 " + cart.length + " items, " + money(total);
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty. So is your fridge, probably.");
    return;
  }
  const total = cart.reduce((sum, i) => sum + products[i].price, 0);
  alert("Order placed! Nothing will arrive. We only have the vibes. Total: " + money(total));
  cart = [];
  showCart();
}

function togglePurple() {
  const purple = document.body.classList.toggle("purple");
  purpleBtn.textContent = purple
    ? "🥦 Okay, make it normal again"
    : "💜 Do not press this button";
}

departments.forEach((d) => deptFilter.add(new Option(d.name, d.name)));
deptGrid.innerHTML = departments
  .map((d) => `<div class="card"><div class="emoji">${d.emoji}</div><h3>${d.name}</h3></div>`)
  .join("");

searchBox.addEventListener("input", showProducts);
deptFilter.addEventListener("change", showProducts);
sortBox.addEventListener("change", showProducts);
productGrid.addEventListener("click", (e) => {
  if (e.target.classList.contains("add")) {
    cart.push(Number(e.target.dataset.index));
    showCart();
  }
});
checkoutBtn.addEventListener("click", checkout);
purpleBtn.addEventListener("click", togglePurple);

showProducts();
showCart();
