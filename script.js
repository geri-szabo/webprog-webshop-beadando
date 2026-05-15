let productData;

fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => {
    let categories = [];
    const navbarNav = document.querySelector(".navbar-nav");
    let navbarHtml = "";
    data.forEach(item => {
      if (!categories.includes((item.category))) {
        categories.push(item.category);
        navbarHtml += `<li class="nav-item"><button class="nav-link" aria-current="page">${item.category}</button></li>`
      };
    });
    navbarNav.innerHTML = navbarHtml;

    document.querySelectorAll(".nav-link").forEach(navLink => {      
      navLink.addEventListener("click", (e) => refreshContainerContent(e.target));
    })
    productData = data;
    refreshContainerContent(document.querySelector(".nav-link"));
    console.log(productData);
  });
  
const container = document.querySelector(".container > .row");
const search = document.querySelector(".search");

let selectedCategory;

const refreshContainerContent = (link) => {
  container.innerHTML = "";
  document.querySelectorAll(".nav-link").forEach(navLink => {      
    navLink.parentElement.setAttribute("selected", false)
  })
  link.parentElement.setAttribute("selected", true);
  let productsHtml = "";
  productData.forEach(product => {
    if (product.category === link.textContent && product.title.toLowerCase().replaceAll(" ", "").includes(search.value.toLowerCase().replaceAll(" ", ""))) {
      productsHtml += `<div class="card col p-2" style="width: 18rem;"><img src="${product.image}" class="card-img-top" alt="${product.title}"><div class="card-body"><h5 class="card-title">${product.title}</h5><p class="card-text">$${product.price}</p><a href="#" class="btn btn-primary">Kosárba</a></div></div>`
    }
  })
  container.innerHTML = productsHtml;
  selectedCategory = link;
};

search.addEventListener("input", (e) => refreshContainerContent(selectedCategory));