let btn = document.querySelector(".new-quote");
let quote = document.querySelector(".text-area");
let person = document.querySelector(".person");
const quotes = async () => {
  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    const data = await response.json();
    return data;
  } catch (error) {
    console.log("error fetching quote", error);
    quote.innerText = "An error occurred. Please try again.";
    person.innerText = "";
  }
};
btn.addEventListener("click", async () => {
  const data = await quotes();
  if (data) {
    quote.innerText = data.quote;
    person.innerText = data.author;
  }
});
