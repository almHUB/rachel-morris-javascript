console.log("JavaScript is connected");

// Create and append footer element to html body

const footerElement = document.createElement("footer");

document.body.appendChild(footerElement);

// Create copyright text and insert in footer

const today = new Date();
//console.log(today);
const thisYear = today.getFullYear();
//console.log(thisYear);
const footer = document.querySelector("footer");
const copyright = document.createElement("p");

copyright.classList.add("footer-class");

copyright.innerHTML = `&copy; ${thisYear} Rachel Morris`;
footer.appendChild(copyright);

// Create list of skills

const skills = [
  "JavaScript",
  "Processing",
  "Solidity",
  "HTML/CSS",
  "Git & GitHub",
  "VS Code",
  "LexisNexis",
  "Westlaw",
  "Everlaw",
  "Relativity",
  "Tableau",
];

let skillsSection = document.querySelector("#Skills");

let skillsList = skillsSection.querySelector("ul");

for (let i = 0; i < skills.length; i++) {
  let skill = document.createElement("li");
  skill.textContent = skills[i];
  skillsList.appendChild(skill);
}

// CREATING THE FORM

const messageForm = document.forms["leave_message"];
document.getElementById("messages").classList.add("hidden");

messageForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = event.target.usersName.value;
  let email = event.target.usersEmail.value;
  let message = event.target.usersMessage.value;

  console.log(`Name: ${name} Email: ${email} Message: ${message}`);

  let messageSection = document.querySelector("#messages");
  let messageList = messageSection.querySelector("ul");
  let newMessage = document.createElement("li");

  //ADDING CLASSES to <ul> and <li> for styling
  messageList.classList.add("msgUl");
  newMessage.classList.add("msgItem");

  newMessage.innerHTML = `<a href="mailto:${email}">${name}</a>
   <span>${message}</span>`;

  //REMOVE BUTTON
  let removeButton = document.createElement("button");
  removeButton.innerText = "remove";
  removeButton.type = "button";

  //REMOVE BUTTON EVENT LISTENER
  removeButton.addEventListener("click", function (event) {
    let entry = removeButton.parentNode;
    entry.remove();

    // console.log("AFTER REMOVE, LIST: " + listLength);
    // console.log(messageList);
    // console.log(newMessage);

    listLength = messageList.getElementsByTagName("li").length;

    if (listLength === 0) {
      messageSection.classList.add("hidden");
    }
  });

  newMessage.appendChild(removeButton);
  messageList.appendChild(newMessage);

  // console.log(messageList);
  // console.log(newMessage);

  let listLength = messageList.getElementsByTagName("li").length;

  //console.log("LIST LEN AFTER SUBMIT: " + listLength);

  if (listLength > 0) {
    messageSection.classList.remove("hidden");
  }

  messageForm.reset();
});

// IMPLEMENTATION OF FETCH API

// fetch the almhub repositories from this URL
fetch("https://api.github.com/users/almhub/repos")
  //fetch will return a promise object, then method will convert the json data into a JS object containing the user repos
  .then((response) => response.json())
  //following then method will store the JS object in the repositories variable
  .then(async (data) => {
    let repositories = data;
    console.log(repositories);
    // console.log(typeof repositories);
    // console.log(repositories.length);
    // console.log(repositories[0]);
    // console.log(repositories[0].name);

    const projectSection = document.getElementById("Projects");
    const projectList = projectSection.querySelector("ul");

    for (let i = 0; i < repositories.length; i++) {
      let project = document.createElement("li");
      let projectPara = document.createElement("p");
      projectPara.innerText = repositories[i].description;

      project.classList.add("projectItem");
      project.innerHTML = `
      <a href="${repositories[i].html_url}">${repositories[i].name}</a>
      <br>
      <p class="projectPara">${projectPara.innerText} </p>
        
      `;
      projectList.appendChild(project);
    }
  })
  .catch((error) => console.error("Error:", error));
