let btn = document.querySelector(".new-quote");
let quote = document.querySelector(".text-area");
let person = document.querySelector(".person");
const getQuote = async () => {
  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    const data = await response.json();
    return data; // Return the data
  } catch (error) {
    console.error("Error fetching quote:", error);
    quote.innerText = "An error occurred. Please try again.";
/*     person.innerText = "";
 */  }
};

btn.addEventListener("click", async () => {
  const data = await getQuote(); // Wait for the data
  if (data) {
    quote.innerText = `"${data.quote}"`; // Add quotes for styling if desired, based on previous code
    person.innerText = data.author;
  }
});
