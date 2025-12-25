document.addEventListener("DOMContentLoaded", () => {
  const offers = document.querySelector(".offers-items");
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");

  let index = 0;

  function slide(to) {
    const total = offers.children.length;
    index = (index + to + total) % total;
    offers.style.transform = translateX(-${index * 100}%);
  }

  next.addEventListener("click", () => slide(1));
  prev.addEventListener("click", () => slide(-1));

  
  setInterval(() => slide(1), 5000);
});

var menuItems = [
  { name: "LASAL CHEESE", price: "$18.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "C:\Users\compu_tech\Desktop\onsite5\img\salad chees.jpg" },
  { name: "JUMBO CRAB SHRIMP", price: "$24.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "C:\Users\compu_tech\Desktop\onsite5\img\avocado.jpg" },
  { name: "KOKTAIL JUICE", price: "$12.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "C:\Users\compu_tech\Desktop\onsite5\img\bangar.jpg" },
  { name: "CAPO STEAK", price: "$60.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "C:\Users\compu_tech\Desktop\onsite5\img\rings.jpg" },
  { name: "ORGANIC FRUIT SALAD", price: "$8.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "C:\Users\compu_tech\Desktop\onsite5\img\donats.jpg" },
  { name: "CHEESE PIZZA", price: "$18.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "C:\Users\compu_tech\Desktop\onsite5\img\salad chees.jpg" },
  { name: "KOFTA MEAT", price: "$40.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "C:\Users\compu_tech\Desktop\onsite5\img\salmon.jpg" },
  { name: "SPANISH PIES", price: "$14.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "C:\Users\compu_tech\Desktop\onsite5\img\bancake.jpg" },
  { name: "CHEESE TOST", price: "$6.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "C:\Users\compu_tech\Desktop\onsite5\img\toost.jpg" },
  { name: "FRUIT SALAD", price: "$14.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "C:\Users\compu_tech\Desktop\onsite5\img\WhatsApp Image 2025-12-17 at 07.44.23_9c30d254.jpg" },
  { name: "CHICKEN SHAWARMA", price: "$20.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "C:\Users\compu_tech\Desktop\onsite5\img\meet.jpg" },
  { name: "MEGA CHEESE PIZZA", price: "$30.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "C:\Users\compu_tech\Desktop\onsite5\img\pizza.jpg" }
];

document.addEventListener("DOMContentLoaded", () => {
  const leftContainer = document.querySelector(".menu-items-left");
  const rightContainer = document.querySelector(".menu-items-right");

  menuItems.forEach((item, i) => {
    const div = document.createElement("div");
    div.classList.add("menu-item");
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name} <span>${item.price}</span></h3>
        <p>${item.description}</p>
      </div>
    `;
    if(i < 6) leftContainer.appendChild(div);
    else rightContainer.appendChild(div);
  });
});

var BtnClose = document.getElementById("close");
var nextBtn = document.getElementById("next");
var prevBtn = document.getElementById("prev");
var BoxContainer = document.getElementById("boxContainer");
var boxItem = document.getElementById("boxItem");
var images = document.querySelectorAll(".img-gallery img");

var imagesArr = Array.from(images);

var currentIndex = 0;


function showImage(index) {
  boxItem.style.backgroundImage = "url(" + imagesArr[index].src + ")";
}


imagesArr.forEach((img, index) => {
  img.addEventListener("click", () => {
    BoxContainer.style.display = "flex";
    currentIndex = index;
    showImage(currentIndex);
  });
});


BtnClose.addEventListener("click", () => {
  BoxContainer.style.display = "none";
});

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if(currentIndex >= imagesArr.length) currentIndex = 0;
  showImage(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex--;
  if(currentIndex < 0) currentIndex = imagesArr.length - 1;
  showImage(currentIndex);
});

BoxContainer.addEventListener("click", (event) => {
  if(event.target === BoxContainer) {
    BoxContainer.style.display = "none";
  }
});
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();


  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var subject = document.getElementById("subject").value.trim();
  var message = document.getElementById("message").value.trim();

  
  var nameError = document.getElementById("name-error");
  var emailError = document.getElementById("email-error");
  var subjectError = document.getElementById("subject-error");
  var messageError = document.getElementById("message-error");

  nameError.textContent = "";
  emailError.textContent = "";
  subjectError.textContent = "";
  messageError.textContent = "";

  var valid = true;

  
  if (name === "") {
    nameError.textContent = "Please enter your name.";
    valid = false;
  } else if (name.length < 3 || name.length > 15) {
    nameError.textContent = "Name must be 3–15 characters.";
    valid = false;
  }

  
  if (email === "") {
    emailError.textContent = "Please enter your email.";
    valid = false;
  }

  
  if (subject !== "" && subject.length < 3) {
    subjectError.textContent = "Subject must be at least 3 characters.";
    valid = false;
  }

  
  if (message !== "" && message.length < 5) {
    messageError.textContent = "Message must be at least 5 characters.";
    valid = false;
  }

  
  if (valid) {
    alert("Form submitted successfully!");
    
  }
});