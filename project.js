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
];
// function buyPetFilter(breeds, targetBreed) {
//   return breeds.filter((breeds) => breeds.category === targetBreed);
// }
// console.log(buyPetFilter(pets, "Rodents"));

// buttons.forEach((button) =>
//   button.addEventListener("click", function (event) {
//     console.log(event.target.closest(".card").getAttributes("data-item"));
//     //go find item ina array
//     //items[data-item]
//   }),
// );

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

// function togglePopup() {
//   document.getElementById("popup").classList.toggle("show");
// }

function inject(pet) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `  <div class="card" data-item="${pet.breedgroup}" data-category="${pet.category}">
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
    const ItemId = card.getAttribute("data-item");
    showCartPopup(ItemId);

    //this prints again console.log(event.target.closest(".card").getAttribute("data-item"));
    // go find item ina array
    //items[data-item]
  }),
);
function showCartPopup(ItemId) {
  const popup = document.getElementById("pop");
  popup.style.display = "block";
  console.log(`${ItemId} added to cart`);
}

// (function () {
//   $("#cart").on("click", function () {
//     $(".shopping-cart").fadeToggle("fast");
//   });
// });
const btnC = document.querySelector(".cart-btn");
console.log(btnC);
btnC.addEventListener("click", function () {
  const popC = document.getElementById("popclose");
  popC.style.display = "none";
});
function hideCartPopup(ItemId) {
  const popup = document.getElementById("pop");
  popup.style.display = "none";
}
document.getElementById("popclose").addEventListener("click", () => hideCart());

// function showCart() {
//   document.querySelector(".pop").style.display = "flex";
// }

// function hideCart() {
//   document.querySelector(".pop").style.display = "none";
// }

// const cart = 0;
// function addToCart(pet) {
//   if (cart[pet.name]) {
//     cart[pet.name].qty++;
//   } else {
//     cart[pet.name] = pet;
//   }
// }
// addToCart(pets);

//splice to remove items from cart
//let x = cart[ouiou,hjkyum,kyu]
//x.splice(1,1) position of item and removie 1 item
//console.log(x)

/*
// cart = [];
// total = 0;
// function addToCarts(items, qty) {}
// addToCarts("Abyssinian Guinea Pig", 2);
// console.log(cart);
*/
