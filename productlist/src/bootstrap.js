import { faker } from '@faker-js/faker';

const render = (el) => {
    let products = '';
    for (let i = 0; i < 10; i++) {
        products += `<li>${faker.commerce.productName()}</li>`;
    }
    el.innerHTML = products;
};

if (process.env.NODE_ENV === 'development') {
    const el = document.getElementById('product-list');
    if (el) {
        render(el);
    }
}

export { render };
