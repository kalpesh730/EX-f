import "./style.css";

document.querySelector("#app").innerHTML = `
  <div class="page-shell">
    <div class="card">
      <div class="card-header">
        <span class="badge">New</span>
        <h1>Welcome to Kalpesh's card</h1>
        <p>Click the button below to reveal the special message.</p>
      </div>
      <button id="helloButton" type="button">Show message</button>
    </div>
  </div>
`;

const button = document.querySelector("#helloButton");
button.addEventListener("click", () => {
  alert("hello this is kalpesh fd");
});
