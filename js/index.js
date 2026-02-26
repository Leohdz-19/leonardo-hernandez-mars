const footer = document.querySelector("footer");

const today = new Date();
const currentYear = today.getFullYear();

const copyright = document.createElement("p");
copyright.innerHTML = "Leonardo Hernandez " + currentYear;

document.body.append(footer);
footer.textContent = copyright.textContent;

const skills = ["Unreal Engine 5", "Level Design", "Premiere Pro", "Canva"];

const skillsSection = document.getElementById("skills");
const skillsList = skillsSection.querySelector("ul");

for (i in skills) {
  const skill = document.createElement("li");
  skill.textContent = skills[i];
  i += 1;
  skillsList.append(skill);
}

const messageForm = document.querySelector("form[name ='leave_message']");

messageForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = event.target.usersName.value;
  const email = event.target.usersEmail.value;
  const message = event.target.usersMessage.value;

  console.log(name, email, message);

  const messageSection = document.getElementById("messages");
  const messageList = messageSection.querySelector("ul");

  const newMessage = document.createElement("li");
  newMessage.innerHTML =
    "<a href='mailto:" +
    email +
    "'>" +
    name +
    "</a><span>   " +
    message +
    "   </span>";

  const removeButton = document.createElement("button");

  removeButton.innerText = "remove";
  removeButton.type = "button";

  removeButton.addEventListener("click", (event) => {
    const entry = removeButton.parentNode;
    entry.remove();
  });

  newMessage.appendChild(removeButton);
  messageList.appendChild(newMessage);

  messageForm.reset();
});

// footer.addEventListener('click', event => {
//     console.log(event.target.text)
//   });

// const headings = document.querySelectorAll(".headings");

// headings.forEach((heading) => {
//   console.log(heading);
// });
