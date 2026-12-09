const pets = [
  //puppies
  {
    breed: "Pitbull Terrier",
    breedgroup: "Terrier",
    category: "puppies",
    price: 693,
    img: "img/1.jpg",
  },
  {
    breed: "Shih Tzu",
    breedgroup: "Toy",
    category: "puppies",
    price: 1091,
    img: "img/2.jpg",
  },
  {
    breed: "Cheweenie",
    breedgroup: "Mixes",
    category: "puppies",
    price: 477,
    img: "img/3.jpg",
  },
  {
    breed: "Basset Hound",
    breedgroup: "Sporting",
    category: "puppies",
    price: 1307,
    img: "img/4.jpg",
  },
  //cats
  {
    breed: "Munchkin",
    breedgroup: "Long & Short",
    category: "kittens",
    price: 1507,
    img: "img/5.jpg",
  },
  {
    breed: "Ragdoll",
    breedgroup: "Semi-Longhaired",
    category: "kittens",
    price: 2520,
    img: "img/6.jpg",
  },
  {
    breed: "Siamese",
    breedgroup: "Short Haired",
    category: "kittens",
    price: 670,
    img: "img/7.jpg",
  },

  {
    breed: "Himalayn",
    breedgroup: "Long Haired",
    category: "kittens",
    price: 1507,
    img: "img/8.jpg",
  },
  //birds
  {
    breed: "Blue Headed Pionus",
    breedgroup: "Pionus",
    category: "birds",
    price: 3750,
    img: "img/9.jpg",
  },
  {
    breed: "Zebra Finch",
    breedgroup: "Finch",
    category: "birds",
    price: 50,
    img: "img/10.jpg",
  },
  {
    breed: "Umbrella Cockatoo",
    breedgroup: "Cockatoo",
    category: "birds",
    price: 2760,
    img: "img/11.jpg",
  },
  {
    breed: "Cockateel",
    breedgroup: "Cockateel",
    category: "birds",
    price: 275,
    img: "img/a.jpg",
  },
  //Rodents
  {
    breed: "Russian Dwarf Hamster",
    breedgroup: "Hamster",
    category: "Rodents",
    price: 20,
    img: "img/13.jpg",
  },
  {
    breed: "Continteial Rabbit",
    breedgroup: "Rabbit",
    category: "Rodents",
    price: 507,
    img: "img/14.jpg",
  },
  {
    breed: "Fancy Mouse",
    breedgroup: "Mouse",
    category: "Rodents",
    price: 10,
    img: "img/15.jpg",
  },
  {
    breed: "Abyssinian Guinea Pig",
    breedgroup: "Guinea Pig",
    category: "Rodents",
    price: 2378,
    img: "img/16.jpg",
  },
]; //NOTES: pets is a constant array of objects / Property Key:Value / array is a list
//NOTES CONT: for cart should be an empty array that should take in pets.breed and pets.price to add to total

// buttons.forEach((button) =>
//   button.addEventListener("click", function (event) {
//     console.log(event.target.closest(".card").getAttributes("data-item"));
//     //go find item ina array
//     //items[data-item]
//   }),
// );     FOR REFERENCE

let category = "all";
function filterByCat(category) {
  document.querySelectorAll(".card").forEach((card) => {
    let cardCat = card.getAttribute("data-category");
    if (category === cardCat || category === "all") {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}
document
  .getElementById("filterK")
  .addEventListener("click", () => filterByCat("kittens"));
document
  .getElementById("filterP")
  .addEventListener("click", () => filterByCat("puppies"));
document
  .getElementById("filterB")
  .addEventListener("click", () => filterByCat("birds"));
document
  .getElementById("filterR")
  .addEventListener("click", () => filterByCat("Rodents"));
document
  .getElementById("filterAll")
  .addEventListener("click", () => filterByCat("all"));

function inject(pet) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `  <div class="card" data-item="${pet.breed}" data-category="${pet.category}">
    <div class="card-content">
    <h2 class="card-header">${pet.breed}</h2>
    <img class="card-img" src="${pet.img}" alt="" />
    <p class= "card-price">$${pet.price}</p>
    <button class="card-btn">Add to Cart</button>
    </div>
    </div>`,
  );
}
pets.forEach((pet) => {
  inject(pet);
});

const buttons = document.querySelectorAll(".card-btn");
console.log(buttons);
buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    const card = event.target.closest(".card");
    const petId = card.getAttribute("data-item");
    // const pet = pets.find((pet) => pet.breed === petId);

    showCartPopup(petId);
    addToCart(petId);
    //THIS PRINTS AGAIN console.log(event.target.closest(".card").getAttribute("data-item"));
    // go find item ina array
    //items[data-item]
  }),
);

// const cart = {Shoes:{name: "Shoes", price:80,qty:4}}
// function addToCart(item){
//   if (cart[item.name]){
//     cart[item.name].qty++
//   }else {
//     cart[item.name] = item
//   }
// }
// addToCart({name:"watch",price:80,qty:1})
//EXPLANATION: When card-btn clicked it targets the closest card(btn on card) and gets the data-item (which is pets.breed) then/+ inputs into the following functions ... showCartPopup + addToCart/ showCartPopup makes popup appear and display that (data.breed was added 4 coding purposes?) / addToCart should get the card array of a pet to add into a blank Cart which is like past projects.

function showCartPopup(petId) {
  const popup = document.getElementById("pop");
  popup.style.display = "block";
  console.log(`${petId} added to cart`);
}

// (function () {
//   $("#cart").on("click", function () {
//     $(".shopping-cart").fadeToggle("fast");
//   });
// }); IDKK

function showBTNCartPopup() {
  showCart();
  document.getElementById("pop").style.display = "block";
}
document.getElementById("popopen").addEventListener("click", showBTNCartPopup);
function hideCartPopup() {
  document.getElementById("pop").style.display = "none";
}
document.getElementById("popclose").addEventListener("click", hideCartPopup);

const cart = {};

function addToCart(petId) {
  const pet = pets.find((pet) => pet.breed === petId);
  if (cart[petId]) {
    cart[petId].qty++;
  } else {
    cart[petId] = { ...pet, qty: 1 };
  }
  showCart();
}
function removeItem(petId) {
  if (!cart[petId]) return;
  cart[petId].qty--;
  if (cart[petId].qty === 0) {
    delete cart[petId];
  }
  showCart();
}
function showCart() {
  const cartItems = document.getElementById("cart-items");
  const items = Object.values(cart);

  if (items.length === 0) {
    cartItems.textContent = "Your cart is empty.";
    return;
  }
  cartItems.innerHTML = "";
  for (const petId of items) {
    cartItems.innerHTML +=
      `<p>${petId.breed} — $${petId.price} qty: ${petId.qty}<button class="remove-btn" data-item="${petId.breed}">🗑️</button></p>`;
  }
}

document.getElementById("cart-items").addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove-btn");
  if (removeButton) {
    removeItem(removeButton.dataset.item);
  }
});
let total = 0
let itemPrice = ${petId.price} * ${petId.qty}
function cartTotal(){
  if (ca = 0){
    document.getElementById("tots").style.display = "none"}
  else 
    return total
    document.getElementById("tots").style.display = "block";
}

                             //closest item line and get attribute 
//splice to remove items from cart
//let x = cart
//x.splice(1,1) position of item and removie 1 item
//console.log(x)

// cart = [];
// total = 0;
// function addToCarts(items, qty) {}
// addToCarts("Abyssinian Guinea Pig", 2);
// console.log(cart);
