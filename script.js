const menu = document.getElementById('menu-icon');
const navList = document.querySelector('.navlist');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navList.classList.toggle('open');
}

const sr = ScrollReveal({
    distance: '60px',
    duration: 2500,
    delay: 400,
    reset: true
})

sr.reveal('.hero-text', { delay: 300, origin: 'top' });
sr.reveal('.hero-img', {  delay: 300, origin: 'bottom' });
sr.reveal('.icons', { delay: 300, origin: 'left' });
sr.reveal('.scroll-down', { delay: 300, origin: 'right' });
