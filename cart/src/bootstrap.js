import { faker } from '@faker-js/faker';

const render = (el) => {
    const cartText = `<div>You have ${faker.number.int({ min: 1, max: 10 })} items in your cart</div>`;
    el.innerHTML = cartText;
};

if (process.env.NODE_ENV === 'development') {
    const el = document.getElementById('cartItems');
    if (el) {
        render(el);
    }
}

export { render };
