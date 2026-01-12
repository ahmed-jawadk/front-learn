const dadJokes = async () => {
  const response = await fetch("https://icanhazdadjoke.com/", {
    method: "GET",
    headers: {
      Accept: "application/json"
    }
  });

  const jsonDadJoke = await response.json();
  console.log(jsonDadJoke.joke);
};

dadJokes();
