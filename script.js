fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => {
    let products = data
    console.log(products);
    
    let ftnproduct = document.getElementById("featured-products")
    let output = ""
    for (let i = 0; i < 4; i++) {
      output += `
      <div class="col-md-3">
        <div class="product-card">
          <img src="${products[i].image}">
          <h5>${products[i].title}</h5>
          <p>${products[i].price}</p>
          <button class="btn btn-outline-primary">Add to Cart</button>
        </div>
      </div> 
    `
    }
    ftnproduct.innerHTML = output
  });
fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => {
    let products = data
    console.log(products);
    
    let fp = document.getElementById("fp")
    let output = ""
    for (let i = 0; i < products.length; i++) {
      output += `
      <div class="col-md-3">
        <div class="product-card">
          <img src="${products[i].image}">
          <h5>${products[i].title}</h5>
          <p>${products[i].price}</p>
          <button class="btn btn-outline-primary">Add to Cart</button>
        </div>
      </div> 
    `
    }
    fp.innerHTML = output
  });
