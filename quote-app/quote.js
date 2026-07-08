const quoteText = document.querySelector(".quote-text");
const quoteAuthor = document.querySelector(".quote-author");

const API_KEY = "xj2J1h3ii2QepH7XRCAy31sUq0Phr1eYNaRHVbVm";

async function getDailyQuote() {
  try {
    const response = await fetch(
      "https://api.api-ninjas.com/v2/quoteoftheday",
      {
        headers: {
          "X-Api-Key": API_KEY,
        },
      },
    );

    const data = await response.json();

    quoteText.textContent = data[0].quote;
    quoteAuthor.textContent = data[0].author;
  } catch (error) {
    console.log(error);
  }
}

getDailyQuote();

