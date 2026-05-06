// ui-views.js — completed solution

function renderNavbar() {
    let nav = document.querySelector('#navbar');

    // Hamburger button — visible only at <=900px via CSS
    let hamburger = document.createElement('div');
    hamburger.setAttribute('role', 'button');
    hamburger.setAttribute('class', 'Navbar-button Navbar-hamburger');
    hamburger.setAttribute('tabindex', '0');
    hamburger.innerHTML = 'MENU <span role="img" aria-label="Menu icon">&equiv;</span>';
    hamburger.addEventListener('click', toggleHamburger);
    hamburger.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleHamburger(); }
    });
    nav.append(hamburger);

    // The 3 nav link buttons — direct children of nav, siblings of hamburger
    let btn;

    btn = document.createElement('div');
    btn.setAttribute('role', 'button');
    btn.setAttribute('class', 'Navbar-button Navbar-link');
    btn.setAttribute('tabindex', '0');
    btn.innerHTML = 'OUTLET MALL SHOPPING';
    btn.addEventListener('click', showWelcome);
    btn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showWelcome(); }
    });
    nav.append(btn);

    btn = document.createElement('div');
    btn.setAttribute('role', 'button');
    btn.setAttribute('class', 'Navbar-button Navbar-link');
    btn.setAttribute('tabindex', '0');
    btn.innerHTML = 'View Return Policy';
    btn.addEventListener('click', showReturnInfo);
    btn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showReturnInfo(); }
    });
    nav.append(btn);

    btn = document.createElement('div');
    btn.setAttribute('role', 'button');
    btn.setAttribute('class', 'Navbar-button Navbar-link');
    btn.setAttribute('tabindex', '0');
    btn.innerHTML = 'View Shopping Cart';
    btn.addEventListener('click', showCart);
    btn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showCart(); }
    });
    nav.append(btn);
}

// CSS-driven toggle: adds/removes 'open' class on the nav element.
// .Navbar.open .Navbar-link { display: block } in CSS shows the links.
function toggleHamburger() {
    document.querySelector('#navbar').classList.toggle('open');
}

function renderProduct(product) {
    let div = document.createElement('div');
    div.setAttribute('class', 'Item');

    // #1a: Item-button has tabindex="0" and role="button"
    // #1b: Both emojis wrapped in <span role="img" aria-label="...">
    //      Star: "starred review rating" (exact label from accessibility inspector)
    //      Cart: "Shopping cart"
    // #2:  Use product.thumbnail (smaller file) instead of product.images[0]
    div.innerHTML = `
        <div class="Item-rating">
            <span role="img" aria-label="starred review rating">&#11088;</span>
            ${ product.rating }
        </div>
        <div class="Item-imageWrapper">
          <img src="${ product.thumbnail }" alt="${ product.title }" />
        </div>
        <div class="Item-details">
          <div class="Item-button"
               role="button"
               tabindex="0"
               onclick="addToCart(${ product.price })"
               onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();addToCart(${ product.price });}">
              <span role="img" aria-label="Shopping cart">&#128722;</span>
              \$${ product.price }
          </div>
          <div class="Item-title">${ product.title }</div>
          <p class="Item-description">${ product.description }</p>
        </div>
    `;
    return div;
}

function showWelcome() {
    showShopModal('<h1>Welcome to OUTLET MALL! We hope you shop here forever!</h1>');
}

function showReturnInfo() {
    showShopModal('<h1>Return Policy</h1><p>Remember: Do not return products, it is against policy!</p>');
}

function showCart() {
    showShopModal('<h1>Shopping Cart</h1><p><strong>TOTAL:</strong> $' + Math.round(cartPrice * 100) / 100 + '</p>');
}

function renderProducts(products) {
    document.querySelector('#products_div').append(...products.map(renderProduct));
}
