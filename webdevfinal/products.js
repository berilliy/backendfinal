async function fetching() {
    try {
        const response = await fetch('http://localhost:5500/products');
        const data = await response.json();
        return data        
    } catch (err) {
        console.log('Unable to connect to server. ' + err)
        document.querySelector(".content-box").innerHTML += `
        <h1> Error. Unable to connect to server </h1>
        `
    }
    
}

async function renderProductsTabWeb() {
    try {   
        console.log('ping')
        fetching().then(data => {
            if (data && data.length > 0) {
                data.forEach((product) => {
                    document.querySelector(".productTab").innerHTML += `
                    <div class="col-md-3 col-sm-6 mb-4 d-flex">
                    <div class="card flex-fill" data-product-id="${product._id}">
                        <img src="${product.image}" class="card-img-top" alt="Product ${product._id}" style="height: 250px; object-fit: cover;">
                        <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${product.title}</h5>
                        <p class="card-text mt-auto">$${product.price}</p>
                        <a class="btn btn-primary mt-2 addCart">Add to Cart</a>
                        </div>
                    </div>
                    </div>
                `
                })
            }
        })
    } catch (err) {
        console.log('Unable to get products. ' + err)
        document.querySelector(".productTab").innerHTML += `
        <h1> Error. Unable to load the page </h1>
        `
    }
    
};

renderProductsTabWeb()
