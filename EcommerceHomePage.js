const loadProducts = async () => {

  const response = await fetch("https://fakestoreapi.com/products");
  const products = await response.json();

  products.forEach((product) => {

    const productDiv = document.createElement("div");

    const title = document.createElement("p");
    title.textContent = product.title;

    const image = document.createElement("img");
    image.src = product.image;

    const button = document.createElement("button");
    button.textContent = "Add to cart";

    button.addEventListener("click", () => {
      addToCart(product.id);
    });

    productDiv.appendChild(title);
    productDiv.appendChild(image);
    productDiv.appendChild(button);

    document.body.appendChild(productDiv);

  });

  const footer = document.createElement("footer");

  const year = new Date().getFullYear();

  footer.textContent = "Copyright " + year;

  document.body.appendChild(footer);

};

const addToCart = async (productId) => {

  const today = new Date();
  const date = today.toISOString().split("T")[0];

  const cartData = {
    userId: 1,
    date: date,
    products: [
      {
        productId: productId,
        quantity: 1
      }
    ]
  };

  const response = await fetch("https://fakestoreapi.com/carts/7", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(cartData)
  });

  const data = await response.json();

  console.log(data);

};

loadProducts();
