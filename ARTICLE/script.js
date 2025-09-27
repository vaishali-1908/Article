// Article data (nested objects like whiteboard)
const articlesData = [
  { 
    title: "Article 1", 
    date: "2025-09-17", 
    shortdesc: "This is the first article", 
    isPublished: true, 
    img: "https://picsum.photos/300/200?1" 
  },
  { 
    title: "Article 2", 
    date: "2025-09-18", 
    shortdesc: "This is the second article", 
    isPublished: false, 
    img: "https://picsum.photos/300/200?2" 
  },
  { 
    title: "Article 3", 
    date: "2025-09-19", 
    shortdesc: "This is the third article", 
    isPublished: true, 
    img: "https://picsum.photos/300/200?3" 
  }
];

const container = document.getElementById("articles");

// For loop with DOM manipulation
for (let i = 0; i < articlesData.length; i++) {
  let art = articlesData[i];
  let card = document.createElement("article");

  card.innerHTML = `
    <img src="${art.img}" alt="${art.title}">
    <h4>${art.title}</h4>
    <p>${art.shortdesc}</p>
    <small>Published: ${art.isPublished}</small>
  `;

  container.appendChild(card);
}