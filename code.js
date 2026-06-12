window.addEventListener("DOMContentLoaded", function() {
  const style = document.createElement("style");
  style.textContent = `
    body {
      margin: 0;
      font-family: Arial, sans-serif;
      background: linear-gradient(135deg, #4e54c8, #8f94fb);
      color: #ffffff;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .container {
      text-align: center;
      max-width: 700px;
      padding: 40px;
      background: rgba(0, 0, 0, 0.18);
      border-radius: 24px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.18);
    }
    .title {
      margin: 0 0 20px;
      font-size: 3rem;
      letter-spacing: -1px;
    }
    .description {
      margin: 0 0 30px;
      line-height: 1.6;
      font-size: 1.1rem;
    }
    .button {
      background: #ffca28;
      color: #1a1a1a;
      border: none;
      padding: 14px 26px;
      border-radius: 999px;
      font-size: 1rem;
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .button:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.16);
    }
  `;
  document.head.appendChild(style);

  const container = document.createElement("div");
  container.className = "container";

  const title = document.createElement("h1");
  title.className = "title";
  title.textContent = "Welcome to Your Website";

  const description = document.createElement("p");
  description.className = "description";
  description.textContent = "This simple site was created with JavaScript. Click the button below to change the content dynamically.";

  const button = document.createElement("button");
  button.className = "button";
  button.textContent = "Change message";
  button.addEventListener("click", function() {
    description.textContent = "Nice! You just updated the page without reloading. Build on this script to add more sections, forms, or interactivity.";
  });

  container.appendChild(title);
  container.appendChild(description);
  container.appendChild(button);
  document.body.appendChild(container);
});
