const obj = [
  {
    img: "https://images.unsplash.com/photo-1696063972707-781c8f573e41?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=900",
    name: "Roy",
    bio: "Creative thinker who loves capturing emotions through photography.",
  },
  {
    img: "https://images.unsplash.com/photo-1603344797033-f0f4f587ab60?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzl8fG1vZGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
    name: "Arjun",
    bio: "Stylish and confident, Arjun is a fashion enthusiast with a modern edge.",
  },
  {
    img: "https://images.unsplash.com/photo-1571513722275-4b41940f54b8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fG1vZGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
    name: "Kabir",
    bio: "A creative soul passionate about design and visual storytelling.",
  },
  {
    img: "https://images.unsplash.com/photo-1596993100471-c3905dafa78e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDN8fG1vZGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
    name: "Rohan",
    bio: "Tech lover and explorer who enjoys learning something new every day.",
  },
  {
    img: "https://images.unsplash.com/photo-1535530705774-695729778c55?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTV8fG1vZGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
    name: "Dev",
    bio: "Adventurer and storyteller with a passion for capturing real moments.",
  },
  {
    img: "https://images.unsplash.com/photo-1559697242-a465f2578a95?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjJ8fG1vZGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
    name: "Ishaan",
    bio: "Calm, focused, and curious — Ishaan brings creativity to everything he does.",
  },
];

const section = document.querySelector("section");
const mainCard = document.createElement("div");
mainCard.classList.add("main-card");

function list(data) {
  mainCard.innerHTML = "";

  if (data.length === 0) {
    const errorElement = document.createElement("span");
    errorElement.textContent = "not found";
    mainCard.append(errorElement);
    section.append(mainCard);
    return;
  }

  const fragment = document.createDocumentFragment();
  data.forEach((val) => {
    const h1 = document.createElement("h1");
    const p = document.createElement("p");
    const img = document.createElement("img");
    const content = document.createElement("div");
    content.classList.add("content");

    var card = document.createElement("div");
    card.classList.add("card");

    h1.textContent = val.name;
    p.textContent = val.bio;
    img.setAttribute("src", val.img);

    content.append(h1, p);

    card.append(img, content);
    fragment.append(card);
  });

  mainCard.append(fragment);
  section.append(mainCard);
}

list(obj);

const input = document.querySelector(".input");

input.addEventListener("input", () => {
  const filter = obj.filter((item) => {
    return item.name.toLowerCase().startsWith(input.value.toLowerCase());
  });
  list(filter);
});
