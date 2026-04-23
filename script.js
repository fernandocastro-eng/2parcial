const redColor = document.querySelector('.red-btn');
const grayColor = document.querySelector('.gray-btn');
const cartButton = document.getElementById('cartButton');
const imageCard = document.querySelector('.image-card');

redColor.addEventListener('click', function() {
    cartButton.style.backgroundColor = 'red';
    imageCard.style.backgroundImage = "url('https://noticias.coches.com/wp-content/uploads/2021/02/Mercedes-Benz-Clase-C-2021-21.jpg')";
});

grayColor.addEventListener('click', function() {
    cartButton.style.backgroundColor = 'gray';
    // Mercedes Gris (Link directo a la foto)
    imageCard.style.backgroundImage = "url('https://noticias.coches.com/wp-content/uploads/2021/02/Mercedes-Benz-Clase-C-2021-17.jpg')";
});