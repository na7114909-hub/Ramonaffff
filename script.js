let burger = document.querySelector('.burger');
burger.addEventListener('click', run)
let menu = document.querySelector('.menu')
function run(){
    burger.classList.toggle('active')
}