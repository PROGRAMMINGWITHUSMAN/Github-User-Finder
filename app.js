let input = document.getElementById("input");
let btn = document.getElementById("btn");
let name = document.getElementById("Actualname");
let usernames = document.getElementById("username");
let joined = document.getElementById("joined");
let bio = document.getElementById("bio");
let repositories = document.getElementById("repo");
let followers = document.getElementById("followers");
let following = document.getElementById("following");
let img = document.getElementById("img");
let locations = document.getElementById("location");
let twitter = document.getElementById("twitter");
let blog = document.getElementById("blog");
let building = document.getElementById("building");

btn.addEventListener("click", async () => {
  let username = input.value;

  if (username === "") {
    input.setAttribute("placeholder", "Enter Username Bruhh....");
  } else {
    try {
      let fetchingData = await fetch(`https://api.github.com/users/${username}`,);

      if (!fetchingData.ok) {
        throw new Error("User not found");
      }

      let data = await fetchingData.json();

      console.log(fetchingData);

      img.setAttribute("src", data.avatar_url);

      if (data.name === null) {
        name.innerText = "";
      } else {
        name.innerText = data.name;
        name.setAttribute("href", data.html_url);
      }

      usernames.innerText = `@${data.login}`;

      let joinedDate = data.created_at.slice(0, 10);
      joined.innerText = `Joined ${joinedDate}`;

      if (data.bio === null) {
        bio.innerText = "This Person has no Bio";
      } else {
        bio.innerText = data.bio;
      }

      repositories.innerText = data.public_repos;
      followers.innerText = data.followers;
      following.innerText = data.following;
      if (data.location === null) {
        locations.innerText = "Not Available";
      } else {
        locations.innerText = data.location;
      }

      if (data.twitter_username === null) {
        twitter.innerText = "Not Available";
      } else {
        twitter.innerText = data.twitter_username;
      }

      if (data.company === null) {
        building.innerText = "Not Available";
      } else {
        building.innerText = data.company;
      }

      if (data.blog === "") {
        blog.innerText = "Not Available";
      } else {
        blog.innerText = data.blog;
      }
    } catch (err) {
      if (err.message === "User not found") {
        input.value = "";
        input.setAttribute("placeholder", "User Not Found");
      } else {
        input.value = "";
        input.setAttribute("placeholder", "Network Error");
      }
    }
  }
});
