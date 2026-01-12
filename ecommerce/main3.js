document.querySelector(".login-button").addEventListener("click", async () => {
  const phoneOrUsername = document.getElementById("phone-number").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!phoneOrUsername || !password) {
    alert("Please fill in both fields.");
    return;
  }

  try {
const credentials = { username: phoneOrUsername, password: password };
fetch('https://fakestoreapi.com/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(credentials)
})
  .then(response => response.json())
  .then(data => console.log(data));
  } catch (error) {
    console.error("Login error:", error);
    alert("An error occurred during login. Please try again.");
  }
});



