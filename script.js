const openGiftButton = document.getElementById("openGift");

const pageOne = document.getElementById("pageOne");
const pageTwo = document.getElementById("pageTwo");
const pageThree = document.getElementById("pageThree");

const wishButton = document.getElementById("wishButton");
const cakeScene = document.getElementById("cakeScene");
const nextPageButton = document.getElementById("nextPageButton");

const envelopeWrap = document.getElementById("envelopeWrap");
const envelopeSeal = document.getElementById("envelopeSeal");


// SHOW THE FIRST BUTTON

window.addEventListener("load", () => {
  setTimeout(() => {
    openGiftButton.classList.add("show-button");
  }, 1800);
});


// PAGE ONE TO PAGE TWO

openGiftButton.addEventListener("click", () => {

  if (pageOne.classList.contains("exit")) return;

  pageOne.classList.add("exit");

  setTimeout(() => {

    pageOne.classList.remove("active");
    pageOne.classList.add("leaving");

    pageTwo.classList.add("active");

    requestAnimationFrame(() => {
      pageTwo.classList.add("show-memories");
    });

  }, 1000);

});


// SHOW THE CAKE

wishButton.addEventListener("click", () => {

  wishButton.classList.add("hide");

  setTimeout(() => {
    wishButton.style.display = "none";
    cakeScene.classList.add("show");
  }, 500);

});


// PAGE TWO TO PAGE THREE

nextPageButton.addEventListener("click", () => {

  if (!pageTwo.classList.contains("active")) return;

  pageTwo.classList.remove("active");
  pageTwo.classList.add("leaving");

  pageThree.classList.add("active");

  setTimeout(() => {
    pageTwo.classList.remove("leaving");
  }, 1000);

});


// OPEN THE ENVELOPE

envelopeSeal.addEventListener("click", () => {

  if (envelopeWrap.classList.contains("opened")) return;

  envelopeWrap.classList.add("opened");

});