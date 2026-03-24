class Ecommerce {
  constructor() {
    this.products = [];
    this.cart = [];
  }

  addProduct(product) {
    this.products.push(product);
  }

  setProductPrice(productId, price) {
    const product = this.products.find((p) => {
      return p.id === productId;
    });

    if (product) {
      product.price = price;
    }
  }

  getAllProducts() {
    return this.products;
  }

  getAllProductsNames() {
    const names = this.products.map((product) => {
      return product.name;
    });

    const result = names.join(";");

    return result;
  }

  getProductById(id) {
    const product = this.products.find((p) => {
      return p.id === id;
    });

    return product;
  }

  getProductsByPrice(initialPrice, finalPrice) {
    const productsInRange = this.products.filter((product) => {
      return product.price >= initialPrice && product.price <= finalPrice;
    });

    return productsInRange;
  }

  addProductToCart(product) {
    this.cart.push(product);
  }

  getCart() {
    return this.cart;
  }

  getCartTotalPrice() {
    const total = this.cart.reduce((accumulator, product) => {
      return accumulator + product.price;
    }, 0);

    return total;
  }
}

// TESTES
const shop = new Ecommerce();

const shoes = { id: 1, name: "Shoes", price: 80 };
const jacket = { id: 2, name: "Jacket", price: 120 };
const hat = { id: 3, name: "Hat", price: 25 };

shop.addProduct(shoes);
shop.addProduct(jacket);
shop.addProduct(hat);

console.log(shop.getAllProductsNames());

console.log(shop.getProductsByPrice(20, 100));

shop.addProductToCart(shoes);
shop.addProductToCart(hat);

console.log(shop.getCart());

console.log(shop.getCartTotalPrice());
