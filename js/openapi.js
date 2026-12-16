// Create copyright text and insert in footer
const today = new Date();
//console.log(today);
const thisYear = today.getFullYear();
//console.log(thisYear);
const footer = document.querySelector("footer");
const copyright = footer.querySelector("span");

copyright.innerHTML = `&copy; ${thisYear} Rachel Morris`;

//USING DOG API ENDPOINTS:
// RANDOM IMG ENDPOINT
// LIST ALL BREEDS ENDPOINT
// BY BREED ENDPOINT

let breed = "";
const randomBreedURL = "https://dog.ceo/api/breeds/image/random";
const allBreedsURL = "https://dog.ceo/api/breeds/list/all";

//GRAB HTML ELEMENTS
//grab the main-img element from the html
const mainImgElement = document.getElementById("main-img");
//grab the dropdown form from the html
const dropDownList = document.forms["select_breed"];
//grab the select element from html
const selectElement = document.getElementById("breed_select");

//FIRST API CALL--RANDOM IMG ENDPOINT: the random_btn WILL DISPLAY A RANDOM IMG FROM ALL DOGS COLLECTION
async function getAnyDog() {
  fetch(randomBreedURL)
    //API response is returned and used here:
    .then(async (response) => {
      //check response status
      console.log("main_response_status:", response.status);
      if (!response.ok) {
        alert("There was a problem with the submitted request.");
        throw new Error("Failed Request: " + response.status);
      }
      //when response is ready, parse returned data
      return response.json();
    })
    .then(
      //use the parsed data here
      (data) => {
        //log the JS object to view data
        console.log("main_response_DataObj:", data);
        //identify/grab object key that holds target value: I want the img link
        const imgLink = data.message;
        //log variable to check it holds desired value/data
        console.log("data.message_value:", imgLink);
        //return the target value for use in next then method
        return imgLink;
        //(this will be represented by response2 below)
      },
    )
    //then take the returned imgLink/response2 and use it set the html main-img src
    .then(async function (response2) {
      //set the main-img src with the imgLink/response2
      mainImgElement.setAttribute("src", response2);
    })
    .catch(console.error);
}

//grab random_button and addEventListener to call getAnyDog function
document.getElementById("random_btn").addEventListener("click", getAnyDog);

//SECOND API CALL--LIST ALL BREEDS ENDPOINT: the DROPDOWN WILL SHOW ALL BREEDS LIST
fetch(allBreedsURL)
  .then(async (response) => {
    //check response status
    console.log("breeds_response_status:", response.status);

    if (!response.ok) {
      alert("There was a problem with the list data request.");
      throw new Error("Failed Request: " + response.status);
    }
    //when response is ready, parse returned data
    return response.json();
  })
  .then((data) => {
    //log JS object
    console.log("breeds_dataObj", data);
    //store the keys of the target object element in allBreeds variable
    const allBreeds = Object.keys(data.message);
    //log the keys to check/view
    console.log("all_breeds: ", allBreeds);
    //the typeof the value stored in allBreeds looks like an array in the log, but the log shows it is an object
    console.log("all_breeds_TYPE: ", typeof allBreeds);

    //although it's an obj, .length method can be used here, and keys can be accessed via index
    console.log("all_breeds_LEN: ", allBreeds.length);
    console.log("all_breeds_IndexSelect[1]: ", allBreeds[1]);

    return allBreeds;
    //(this will be represented by response2 below)
  })
  .then(async function (response2) {
    //iterate through the allBreeds object like an array and for each key/breed:
    for (let i = 0; i < response2.length; i++) {
      //create an option element
      const breedOption = document.createElement("option");
      //set the option element innerText = response2[i]/allBreeds[i]
      breedOption.innerText = response2[i];
      //each key/breed will append as an option element in selectElement
      selectElement.appendChild(breedOption);
    }
  })
  .catch(console.error);

//change main-img to random img of SELECTED BREED BASED ON DROPDOWN SELECTION
dropDownList.addEventListener("submit", async function (event) {
  event.preventDefault();
  //the select element first requires a selection to activate a click

  let breedSelection = event.target.breedList.value;

  console.log("selected_breed: ", breedSelection);

  //update the value of breed to the breedSelection
  breed = breedSelection;
  console.log(breed);

  let selectBreedURL = "https://dog.ceo/api/breed/" + breed + "/images/random";

  //FINAL API CALL--BY BREED ENDPOINT: the submit button WILL DISPLAY A RANDOM IMG OF SELECTED BREED
  fetch(selectBreedURL)
    .then(async (response) => {
      //check response status
      console.log("selectBreed_response_status:", response.status);

      if (!response.ok) {
        alert("There was a problem with the selected data request.");
        throw new Error("Failed Request: " + response.status);
      }
      //when response is ready, parse returned data
      return response.json();
    })
    .then((data) => {
      //log the JS object to view data
      console.log("selectBreed_response_DataObj:", data);
      //identify/grab key that holds target value: I want the selected breed img link
      const selectBreedImgLink = data.message;
      //log variable to check it holds desired value/data
      console.log("data.message_value:", selectBreedImgLink);
      //return the target value for use in next then method
      return selectBreedImgLink;
      //(this will be represented by response2 below)
    })
    //then take the returned selectBreedImgLink/response2 and use it set the html main-img src
    .then(async function (response2) {
      //set the main-img src with the selectBreedImgLink/response2
      mainImgElement.setAttribute("src", response2);
    })
    .catch(console.error);
});

// CREATING THE STORY FORM

const storyForm = document.forms["write_story"];
document.getElementById("stories").classList.add("hidden");

storyForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = event.target.usersName.value;
  let title = event.target.usersTitle.value;
  let story = event.target.usersStory.value;

  console.log(`Name: ${name} Title: ${title} Story: ${story}`);

  let storySection = document.querySelector("#stories");
  let storyList = storySection.querySelector("ul");
  let newStory = document.createElement("li");

  //ADDING CLASSES to <ul> and <li> for styling
  storyList.classList.add("storyUl");
  newStory.classList.add("storyItem");

  newStory.innerHTML = `${title}  &nbsp;|&nbsp;  ${name} <br> <br> <span>${story}</span> <br><br>`;

  //REMOVE BUTTON
  let removeButton = document.createElement("button");
  removeButton.innerText = "remove";
  removeButton.type = "button";

  //REMOVE BUTTON EVENT LISTENER
  removeButton.addEventListener("click", function (event) {
    let entry = removeButton.parentNode;
    entry.remove();

    // console.log("AFTER REMOVE, LIST: " + listLength);
    // console.log(storyList);
    // console.log(newStory);

    listLength = storyList.getElementsByTagName("li").length;

    if (listLength === 0) {
      storySection.classList.add("hidden");
    }
  });

  newStory.appendChild(removeButton);
  storyList.appendChild(newStory);

  // console.log(messageList);
  // console.log(newMessage);

  let listLength = storyList.getElementsByTagName("li").length;

  //console.log("LIST LEN AFTER SUBMIT: " + listLength);

  if (listLength > 0) {
    storySection.classList.remove("hidden");
  }

  storyForm.reset();
});
