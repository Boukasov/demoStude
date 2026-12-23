const dropdown = document.getElementById('dropdown');
const menu = document.getElementById('Menu');
const imgPashl = document.getElementById('imgPashl');
const logo = document.getElementById('logo');
const welcomMin =  document.getElementById('welcomMin');
const ScrollBar = document.getElementById('scrollContainer')
const BlueGlow = '0 0 30px rgba(0, 60, 255, 0.99), 0 0 60px rgba(21, 87, 253, 0.98), 0 0 100px rgba(46, 84, 251, 0.98)';
const targetClick = 5;
const YellowGlow = '0 0 30px rgba(235, 246, 32), 0 0 60px rgba(234, 237, 28),0 0 100px rgba(233, 222, 11, 0.916)';
const closeClick = 6;
let click = 0;


welcomMin.addEventListener('mouseenter', function() {
    this.src = "images/WelcomeMinAlt.jpg";
    this.classList.add('hover');
    this.classList.add('shake');
});

welcomMin.addEventListener('mouseleave', function() {
    this.src = "images/WelcomeMain.jpg";
    this.classList.remove('hover');
    this.classList.remove('shake');
});


menu.addEventListener('click', function() {
    dropdown.classList.toggle('open');
    
});

logo.addEventListener('click', function() {
    console.log("1");
    
    click++;



    if(click == targetClick)
        imgPashl.classList.toggle('open');

    if(click == closeClick){

        imgPashl.classList.remove('open');
        click = 0;}
    
});
const gradient = 'radial-gradient(circle, rgba(222, 252, 23, 1) 0%, rgba(206, 217, 52, 1) 36%, rgba(212, 209, 51, 1) 68%, rgba(237, 221, 83, 1) 100%)';
const btn_monster = document.getElementById('monsterLogo_person')
const btn_minion =  document.getElementById('minionLogo_person')
const img_one =  document.getElementById('james__img')
const img_two =   document.getElementById('otto__img')
const img_three =  document.getElementById('henry__img')
const secret = document.getElementById('secret__img')
const gradient2 = 'radial-gradient(circle,rgba(23, 126, 252, 1) 0%, rgba(52, 165, 217, 1) 36%, rgba(51, 97, 212, 1) 68%, rgba(83, 93, 237, 1) 100%)';

btn_monster.addEventListener('click', function() {
    document.body.style.background = gradient2;
    img_one.src = "images/Phillip.png";
    img_one.width = 500;
    img_one.height = 500;
    img_two.src = "images/Howard.png";
    img_two.width = 500;
    img_two.height = 500
    img_three.src = "images/gommi.png";
    ScrollBar.style.boxShadow =  BlueGlow;

});
btn_minion.addEventListener('click', function() {
    document.body.style.background = gradient;
    img_one.src = "images/James.png";
    img_one.width = 500;
    img_one.height = 500;
    img_two.src = "images/otto.png";
    img_two.width = 500;
    img_two.height = 500
    img_three.src = "images/henry.png";
    ScrollBar.style.boxShadow = YellowGlow;

});
const container = document.getElementById('scrollContainer');
const prevBtn = document.getElementById('prev_button');
const nextBtn = document.getElementById('next_button');

const slideWidth = 740; // ширина одного фото

// Вперед
nextBtn.addEventListener('click', function() {
    container.scrollBy({
        left: slideWidth,
        behavior: 'smooth'
    });
});

// Назад
prevBtn.addEventListener('click', function() {
    container.scrollBy({
        left: -slideWidth,
        behavior: 'smooth'
    });
});