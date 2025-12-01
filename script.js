let menu = document.querySelector('#menu-bar');
let navbar = document.querySelector('.navbar');

menu.onclick = () =>{
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
}

window.onscroll = () =>{
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');

    // Scroll top button
    let scrollTop = document.querySelector('#scroll-top');
    if(window.scrollY > 100){
        scrollTop.style.display = 'block';
    } else{
        scrollTop.style.display = 'none';
    }
}

// Loader
let loader = document.querySelector('.loader-container');

window.onload = () =>
    loader.style.display = 'none';
