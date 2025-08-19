document.addEventListener("DOMContentLoaded", () => {
    const aumentarFonte = document.getElementById('aumentar-fonte');
    const diminuirFonte = document.getElementById('diminuir-fonte');
    const body = document.body;

    aumentarFonte.addEventListener('click', () => {
        let fontSize = window.getComputedStyle(body).fontSize;
        body.style.fontSize = (parseInt(fontSize) + 2) + 'px';
    });

    diminuirFonte.addEventListener('click', () => {
        let fontSize = window.getComputedStyle(body).fontSize;
        body.style.fontSize = (parseInt(fontSize) - 2) + 'px';
    });
});
