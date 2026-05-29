/**
 * absolute top-14 w-full left-0 bg-slate-800 divide-gray-900 divide-y-2 border
 */
const menu = document.querySelector('.menu');
const hamburgerMenu = document.querySelector('.hamburger-menu');

menu.addEventListener('click', displayMenu);
hamburgerMenu.addEventListener('click', displayMenu);

const iconBars = document.querySelector('.fa-bars');
const iconClose = document.querySelector('.fa-xmark');

function displayMenu(){
 if(menu.classList.contains('absolute')){
    menu.classList.add('hidden');
    
    iconBars.computedStyleMap.display = 'inline';
    iconClose.computedStyleMap.display = 'none';
    
    menu.classList.remove('absolute');
    menu.classList.remove('top-14');
    menu.classList.remove('w-full');
    menu.classList.remove('left-0');
    menu.classList.aremove('bg-slate-800');
    menu.classList.remove('divide-gray-900');
    menu.classList.remove('divide-y-2');

 }else{
    menu.classList.remove('hidden');
    iconBars.computedStyleMap.display = 'none';
    iconClose.computedStyleMap.display = 'inline';

    menu.classList.remove('absolute');
    menu.classList.remove('top-14');
    menu.classList.remove('w-full');
    menu.classList.remove('left-0');
    menu.classList.aremove('bg-slate-800');
    menu.classList.remove('divide-gray-900');
    menu.classList.remove('divide-y-2');

 }
}