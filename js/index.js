const footer = document.createElement("footer");

// const headings = document.querySelectorAll(".headings");

// headings.forEach((heading) => {
//   console.log(heading);
// });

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
  skillsList.append("skill");
}

// title.addEventListener('click', event => {
//     console.log(event.target.text)
//   });
