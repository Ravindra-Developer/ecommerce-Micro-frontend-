const render = (el) => {
    el.innerHTML = `<div>Payment Module</div>`;
};

if (process.env.NODE_ENV === 'development') {
    const el = document.getElementById('payment');
    if (el) {
        render(el);
    }
}

export { render };