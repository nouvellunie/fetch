const comments = document.querySelector(".comments");

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function renderComments(data) {
  data.forEach(({ name, email, body }) => {
    const card = createElement("article", "comments__card", "");
    const title = createElement("h3", "comments__name", `Name: ${name}`);
    const link = createElement("a", "comments__email", `Email: ${email}`);
    const text = createElement("p", "comments__body", `Comment: ${body}`);

    link.href = `mailto:${email}`;
    card.append(title, link, text);
    comments.append(card);
  });
}

async function getComments() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/comments",
    );

    if (!response.ok) {
      throw new Error(response.status);
    }

    renderComments(await response.json());
  } catch (error) {
    comments.append(
      createElement("p", "comments__error", "Failed to load comments"),
    );
  }
}

getComments();
