// ==================== GLOBAL VARIABLES ====================
let cartItems = [];
let userReviews = [];

// ==================== MENU DATABASE ====================
const menuDB = {
  pizzas: {
    title: "Artisan Pizza Collection",
    description:
      "Handcrafted with premium ingredients and baked to perfection in our stone-fired ovens",
    items: {
      lg_margherita: {
        name: "Margherita Classica (Large)",
        price: 21.99,
        image:
          "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "San Marzano tomatoes, fresh mozzarella, basil",
        size: '14"',
      },
      lg_pepperoni: {
        name: "Pepperoni Supreme (Large)",
        price: 23.99,
        image:
          "https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Tomato sauce, mozzarella, premium pepperoni",
        size: '14"',
      },

      md_meatlovers: {
        name: "Carnivore Feast (Medium)",
        price: 19.99,
        image:
          "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description:
          "Tomato sauce, mozzarella, pepperoni, Italian sausage, bacon",
        size: '12"',
      },
      sm_mediterranean: {
        name: "Mediterranean (Small)",
        price: 14.99,
        image:
          "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Olive oil, mozzarella, spinach, feta, red onions, olives",
        size: '10"',
      },
      sm_spicy: {
        name: "Spicy Inferno (Small)",
        price: 15.99,
        image:
          "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Spicy tomato sauce, mozzarella, jalapeños, spicy sausage",
        size: '10"',
      },
    },
  },
  burgers: {
    title: "Gourmet Burger Selection",
    description:
      "Handcrafted burgers made with premium beef, fresh ingredients, and artisan buns",
    items: {
      prem_classic: {
        name: "Classic Cheeseburger",
        price: 14.99,
        image:
          "https://images.unsplash.com/photo-1553979459-d2229ba7433b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description:
          "Angus beef patty, cheddar cheese, lettuce, tomato, special sauce",
      },
      prem_bacon: {
        name: "Bacon Deluxe",
        price: 16.99,
        image:
          "https://images.unsplash.com/photo-1586816001966-79b736744398?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description:
          "Beef patty, crispy bacon, swiss cheese, caramelized onions, BBQ sauce",
      },
      cl_double: {
        name: "Double Cheeseburger",
        price: 18.99,
        image:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description:
          "Two beef patties, double cheese, pickles, onions, special sauce",
      },
      cl_california: {
        name: "California Burger",
        price: 15.99,
        image:
          "https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Beef patty, avocado, sprouts, tomato, garlic aioli",
      },
      sp_truffle: {
        name: "Truffle Burger",
        price: 22.99,
        image:
          "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Wagyu beef patty, truffle aioli, wild mushrooms, arugula",
      },
    },
  },
  wings: {
    title: "Signature Wings",
    description:
      "Crispy, juicy wings tossed in your choice of signature sauces",
    items: {
      wings_buffalo: {
        name: "Buffalo Wings",
        price: 12.99,
        image:
          "https://images.unsplash.com/photo-1562967916-eb82221dfb92?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YnVmZmFsbyUyMHdpbmdzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=80",
        description:
          "Crispy wings tossed in classic buffalo sauce, served with celery and ranch",
      },
      wings_bbq: {
        name: "BBQ Wings",
        price: 13.99,
        image:
          "https://www.thecookierookie.com/wp-content/uploads/2024/02/bbq-chicken-wings-recipe-2.jpg",
        description: "Smoky BBQ glazed wings with a hint of sweetness",
      },
      wings_honey: {
        name: "Honey Garlic Wings",
        price: 14.99,
        image:
          "https://www.fifteenspatulas.com/wp-content/uploads/2018/06/Honey-Garlic-Chicken-Wings-Fifteen-Spatulas-10-640x959.jpg",
        description: "Sweet honey and garlic glazed wings with sesame seeds",
      },
      wings_spicy: {
        name: "Spicy Korean Wings",
        price: 14.99,
        image:
          "https://www.fifteenspatulas.com/wp-content/uploads/2018/04/Korean-Chicken-Wings-Fifteen-Spatulas-10-640x959.jpg",
        description:
          "Gochujang glazed wings with a spicy kick, topped with green onions",
      },
    },
  },
  fries: {
    title: "Gourmet Fries",
    description: "Crispy golden fries with delicious toppings and dips",
    items: {
      fries_classic: {
        name: "Classic Fries",
        price: 5.99,
        image:
          "https://images.unsplash.com/photo-1576107232684-1279f390859f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Golden crispy fries with sea salt, served with ketchup",
      },
      fries_cheese: {
        name: "Cheese Fries",
        price: 8.99,
        image:
          "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Loaded fries with melted cheddar cheese and bacon bits",
      },
      fries_truffle: {
        name: "Truffle Parmesan Fries",
        price: 9.99,
        image:
          "https://eatsbythebeach.com/wp-content/uploads/2021/07/Parmesan-Truffle-Fries-1-Eats-By-The-Beach.jpg",
        description: "Crispy fries tossed in truffle oil and grated parmesan",
      },
      fries_chili: {
        name: "Chili Cheese Fries",
        price: 10.99,
        image:
          "https://everydaydishes.com/wp-content/uploads/2015/02/baked-chili-cheese-fries-everydaydishes_com-H-700x460.jpg",
        description: "Fries topped with hearty chili, cheese, and onions",
      },
    },
  },
  deals: {
    title: "Special Deals & Combos",
    description: "Get more for less with our exclusive meal deals",
    items: {
      deal_family: {
        name: "Family Feast",
        price: 34.99,
        image:
          "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description:
          "2 large pizzas, 1 side of wings, and 2 drinks. Perfect for family movie night!",
        includes: ["2 Large Pizzas", "1 Order of Wings", "2 Soft Drinks"],
      },
      deal_date: {
        name: "Date Night Deal",
        price: 24.99,
        image:
          "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description:
          "1 medium pizza, 1 side of fries, and 2 drinks. Perfect for a cozy night in!",
        includes: ["1 Medium Pizza", "1 Side of Fries", "2 Soft Drinks"],
      },
      deal_wings: {
        name: "Wing Lover's Special",
        price: 28.99,
        image:
          "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description:
          "3 orders of wings with different sauces and 2 drinks. Choose any 3 wing flavors!",
        includes: ["3 Orders of Wings", "2 Soft Drinks", "3 Dipping Sauces"],
      },
      deal_lunch: {
        name: "Lunch Combo",
        price: 14.99,
        image:
          "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description:
          "Personal pizza, side salad, and drink. Available Monday-Friday 11AM-2PM",
        includes: ["1 Personal Pizza", "1 Side Salad", "1 Soft Drink"],
        timeRestriction: "Weekdays 11AM-2PM",
      },
      deal_game: {
        name: "Game Day Package",
        price: 49.99,
        image:
          "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description:
          "Everything you need for game day: 2 large pizzas, 2 orders of wings, fries, and 4 drinks",
        includes: [
          "2 Large Pizzas",
          "2 Orders of Wings",
          "1 Large Fries",
          "4 Soft Drinks",
        ],
      },
    },
  },
};

// ==================== CORE FUNCTIONS ====================

// Function to generate menu items for a specific category
function generateMenuItems(category, containerId) {
  // Find the container element where we'll put the menu items
  const container = document.getElementById(containerId);

  // Get the category data from our menu database
  const categoryData = menuDB[category];

  // If container or category doesn't exist, stop the function
  if (!container || !categoryData) return;

  // Create an empty string to build our HTML
  let itemsHTML = "";

  // Loop through each item in the category
  for (const [id, item] of Object.entries(categoryData.items)) {
    const isDeal = category === "deals";

    // Create HTML for a menu card with all item details
    itemsHTML += `
                  <div class="menu-card${isDeal ? " deal-card" : ""}" data-id="${id}" data-category="${category}">
                      <div class="menu-image">
                          <img src="${item.image}" alt="${item.name}">
                      </div>
                      <div class="menu-info">
                          <h4>${item.name}</h4>
                          <p>${item.description}</p>
                          
                          ${
                            item.size
                              ? `<div class="item-size">${item.size}</div>`
                              : ""
                          }
                          ${
                            item.includes
                              ? `<ul class="deal-includes">${item.includes
                                  .map((inc) => `<li>${inc}</li>`)
                                  .join("")}</ul>`
                              : ""
                          }
                          ${
                            item.timeRestriction
                              ? `<div class="time-restriction">Available: ${item.timeRestriction}</div>`
                              : ""
                          }
                          <div class="price">$${item.price.toFixed(2)}</div>
                                                                                        
                          <div class="action-buttons">
                              <button class="buy-btn">Buy Now</button>    
                              <button class="cart-btn">
                                  <i class="fas fa-shopping-cart"></i>
                                  Add to Cart
                              </button>
                          </div>
                      </div>
                  </div>
              `;
  }

  // Put the generated HTML into the container
  container.innerHTML = itemsHTML;

  // Add click functionality to the buttons
  addButtonEventListeners();
}

// Function to add event listeners to all buttons
function addButtonEventListeners() {
  const cartButtons = document.querySelectorAll(".cart-btn");

  cartButtons.forEach((button, index) => {
    const hasListener = button.hasAttribute("data-listener-attached");

    if (hasListener) {
      return;
    }

    button.setAttribute("data-listener-attached", "true");

    button.addEventListener("click", function () {
      console.log(`Button ${index + 1} clicked - should add ONE item`);
      const menuCard = this.closest(".menu-card");
      const itemId = menuCard.getAttribute("data-id");
      const category = menuCard.getAttribute("data-category");
      addToCart(itemId, category);
    });
  });
}

// Function to add item to cart
function addToCart(itemId, category) {
  // Get item details from menu database
  const item = menuDB[category].items[itemId];

  if (item) {
    // Check if item already exists in cart
    const existingItem = cartItems.find(
      (cartItem) => cartItem.id === itemId && cartItem.category === category
    );

    if (existingItem) {
      // Increase quantity if item already in cart
      existingItem.quantity += 1;
    } else {
      // Add new item to cart
      cartItems.push({
        id: itemId,
        name: item.name,
        price: item.price,
        image: item.image,
        category: category,
        quantity: 1,
      });
    }

    // Update cart UI
    updateCartUI();

    // Show confirmation message
    showNotification(`${item.name} added to cart!`);
  }
}

// Function to update cart UI
function updateCartUI() {
  const cartCount = document.getElementById("cart-count");
  if (!cartCount) return;

  // Calculate total items in cart
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Update cart count text
  cartCount.textContent = totalItems;

  // Show or hide cart count based on items
  cartCount.style.display = totalItems > 0 ? "flex" : "none";

  // Update cart modal if it's open
  updateCartModal();
}

// Function to update cart modal
function updateCartModal() {
  const cartItemsList = document.getElementById("cart-items-list");
  const cartTotal = document.getElementById("cart-total");
  const emptyCartMessage = document.getElementById("empty-cart-message");
  const cartItemsContainer = document.getElementById("cart-items-container");

  if (!cartItemsList || !cartTotal) return;

  if (cartItems.length === 0) {
    emptyCartMessage.style.display = "block";
    cartItemsContainer.style.display = "none";
    return;
  }

  emptyCartMessage.style.display = "none";
  cartItemsContainer.style.display = "block";

  // Clear current cart items
  cartItemsList.innerHTML = "";

  // Calculate total price
  let total = 0;

  // Add each item to the cart list
  cartItems.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const row = document.createElement("tr");
    row.innerHTML = `
                  <td>
                      <div class="d-flex align-items-center">
                          <img src="${item.image}" alt="${
      item.name
    }" class="cart-item-image me-3">
                          <div>${item.name}</div>
                      </div>
                  </td>
                  <td>$${item.price.toFixed(2)}</td>
                  <td>                                           
                      <div class="quantity-controls">
                          <button class="btn btn-sm btn-outline-secondary decrease-quantity" data-index="${index}">-</button>
                          <span>${item.quantity}</span>
                          <button class="btn btn-sm btn-outline-secondary increase-quantity" data-index="${index}">+</button>
                      </div>
                  </td>
                  <td>$${itemTotal.toFixed(2)}</td>
                                                                                              
                  <td>
                      <button class="btn btn-link text-danger remove-item" data-index="${index}">
                          <i class="bi bi-trash"></i>
                      </button>
                  </td>
              `;

    cartItemsList.appendChild(row);
  });

  // Update total price
  cartTotal.textContent = `$${total.toFixed(2)}`;

  // Add event listeners to quantity buttons
  document.querySelectorAll(".increase-quantity").forEach((button) => {
    button.addEventListener("click", function () {
      const index = parseInt(this.getAttribute("data-index"));
      cartItems[index].quantity += 1;
      updateCartUI();
    });
  });

  document.querySelectorAll(".decrease-quantity").forEach((button) => {
    button.addEventListener("click", function () {
      const index = parseInt(this.getAttribute("data-index"));
      if (cartItems[index].quantity > 1) {
        cartItems[index].quantity -= 1;
      } else {
        cartItems.splice(index, 1);
      }
      updateCartUI();
    });
  });

  document.querySelectorAll(".remove-item").forEach((button) => {
    button.addEventListener("click", function () {
      const index = parseInt(this.getAttribute("data-index")); //
      cartItems.splice(index, 1);
      updateCartUI();
    });
  });
}

// Function to show notification
function showNotification(message) {
  // Remove any existing notifications
  const existingNotifications = document.querySelectorAll(".notification");
  existingNotifications.forEach((notification) => notification.remove());

  // Create notification element
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.textContent = message;

  // Add to page
  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.opacity = "0";
    setTimeout(() => notification.remove(), 500);
  }, 3000);
}

// Function to open checkout
function openCheckout() {
  // For now, just show a message
  showNotification("Proceeding to checkout!");

  // You can implement actual checkout modal/page later
  console.log("Cart items for checkout:", cartItems);
}

// Function to handle cart icon click
function setupCartIcon() {
  const cartIcon = document.getElementById("for-cart");
  if (cartIcon) {
    cartIcon.addEventListener("click", function () {
      updateCartModal();
    });
  }
}

// Function to setup category buttons
function setupCategoryButtons() {
  const categoryButtons = document.querySelectorAll(".fourbtns .btn");

  categoryButtons.forEach((button) => {
    const category = button.getAttribute("data-category");

    // Add click event to scroll to section
    button.addEventListener("click", function () {
      const sectionId = `${category}-section`;
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

// Function to setup search functionality
function setupSearch() {
  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");

  if (searchInput && searchResults) {
    searchInput.addEventListener("input", function () {
      const searchTerm = this.value.toLowerCase().trim();

      // Clear previous results
      searchResults.innerHTML = "";

      if (searchTerm.length < 2) {
        searchResults.style.display = "none";
        return;
      }

      let results = [];

      // Search through all categories
      for (const category in menuDB) {
        for (const [id, item] of Object.entries(menuDB[category].items)) {
          if (
            item.name.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm)
          ) {
            results.push({ ...item, id, category });
          }
        }
      }

      if (results.length > 0) {
        searchResults.style.display = "block";

        results.forEach((item) => {
          const resultItem = document.createElement("div");
          resultItem.className = "search-result-item";
          resultItem.innerHTML = `
                              <img src="${item.image}" alt="${item.name}">
                              <div class="info">
                                  <div class="name">${item.name}</div>
                                  <div class="category">${item.category}</div>
                              </div>
                              <div class="price">$${item.price.toFixed(2)}</div>
                          `;

          resultItem.addEventListener("click", function () {
            // Scroll to the relevant section                         need a little explaination
            const section = document.getElementById(`${item.category}-section`);
            if (section) {
              section.scrollIntoView({ behavior: "smooth" });
            }

            // Clear search
            searchInput.value = "";
            searchResults.style.display = "none";
          });

          searchResults.appendChild(resultItem);
        });
      } else {
        searchResults.style.display = "none";
      }
    });

    // Hide search results when clicking outside                a little explaination
    document.addEventListener("click", function (e) {
      if (
        !searchInput.contains(e.target) &&
        !searchResults.contains(e.target)
      ) {
        searchResults.style.display = "none";
      }
    });
  }
}

// Function to handle review submission
function setupReviewSubmission() {
  const reviewButton = document.getElementById("write-review-btn");
  if (reviewButton) {
    reviewButton.addEventListener("click", function () {
      // Create a simple review form
      const userName = prompt("Please enter your name:");
      if (userName) {
        const reviewText = prompt("Please enter your review:");
        if (reviewText) {
          const rating = prompt("Please enter your rating (1-5):");
          if (rating && rating >= 1 && rating <= 5) {
            addReview(userName, reviewText, parseInt(rating));
          }
        }
      }
    });
  }
}

// Function to add a new review
function addReview(userName, reviewText, rating) {
  const newReview = {
    name: userName,
    text: reviewText,
    rating: rating,
    date: "Just now",
  };

  userReviews.push(newReview);
  showNotification("Thank you for your review!");
}

// Function to open the correct auth tab when Login/Sign Up is clicked
function setupAuthTabSwitch() {
  const authButtons = document.querySelectorAll("[data-auth-tab]");

  authButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const tab = this.getAttribute("data-auth-tab");
      const tabButton = document.getElementById(`${tab}-tab`);
      if (tabButton) {
        new bootstrap.Tab(tabButton).show();
      }
    });
  });
}

// Function to setup auth forms
function setupAuthForms() {
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      // a little explaination
      e.preventDefault();
      showNotification("Login successful!");
      // a little explaination
      $("#authModal").modal("hide");
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();
      showNotification("Account created successfully!");
      $("#authModal").modal("hide");
    });
  }
}

// Function to setup checkout button
function setupCheckoutButton() {
  const checkoutBtn = document.getElementById("checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      if (cartItems.length > 0) {
        showNotification("Order placed successfully!");
        cartItems = [];
        updateCartUI();
        $("#cartModal").modal("hide");
      }
    });
  }
}

// ==================== INITIALIZATION ====================

// Wait until page is fully                                                        need some here
document.addEventListener("DOMContentLoaded", function () {
  // Generate all menu sections
  generateMenuItems("pizzas", "pizzas-container");
  generateMenuItems("burgers", "burgers-container");
  generateMenuItems("wings", "wings-container");
  generateMenuItems("fries", "fries-container");
  generateMenuItems("deals", "deals-container");

  // Setup cart icon functionality
  setupCartIcon();

  // Initialize cart UI
  updateCartUI();

  // Setup category buttons
  setupCategoryButtons();

  // Setup search functionality
  setupSearch();

  // Setup review submission
  setupReviewSubmission();

  // Setup auth forms
  setupAuthForms();

  // Setup auth tab switching
  setupAuthTabSwitch();

  // Setup checkout button
  setupCheckoutButton();

  // Add some sample reviews
  userReviews = [
    {
      name: "John Doe",
      text: "The best fast food I've ever had! The burgers are juicy, the pizzas are perfectly crispy, and the service is exceptional. Highly recommend!",
      rating: 5,
      date: "2 days ago",
    },
    {
      name: "Sarah Johnson",
      text: "The pizza was absolutely delicious! Fresh ingredients and perfect crust. Delivery was quick and the food was still hot. Will definitely order again!",
      rating: 4.5,
      date: "1 week ago",
    },
    {
      name: "Mike Chen",
      text: "The wings were incredible! Perfectly cooked with amazing flavor. The deals section has great offers too. Best fast food in town!",
      rating: 5,
      date: "3 days ago",
    },
    {
      name: "Emily Davis",
      text: "Loved the veggie options! The Mediterranean pizza was fresh and flavorful. Great portion sizes and reasonable prices. Will be back soon!",
      rating: 4,
      date: "5 days ago",
    },
  ];
});
