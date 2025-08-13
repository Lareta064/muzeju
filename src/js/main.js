document.addEventListener("DOMContentLoaded", function () {
   let bodyEl = document.body;
    	/*open mobile menu */
    const menuButton = document.querySelector('#menu-toggle');
    const mobileMenu = document.querySelector('#header-menu');
    
    menuButton.addEventListener('click', ()=> {
      const elActive = mobileMenu.querySelector('.has-drop-menu.active');
      if( menuButton.classList.contains('active')){
        menuButton.classList.remove('active');
        mobileMenu.classList.remove('active');
        if(elActive){elActive.classList.remove('active');}
        bodyEl.classList.remove('lock');
        
      }else{
        menuButton.classList.add('active');
        mobileMenu.classList.add('active');
        bodyEl.classList.add('lock');
      }
    });
   
const mobileHasSubMenu = mobileMenu.querySelectorAll('.has-drop-menu');

if (mobileHasSubMenu.length > 0) {
  mobileHasSubMenu.forEach((el) => {
    const elBtn = el.querySelector('.menu-list__btn');

    elBtn.addEventListener('click', () => {
      const isActive = el.classList.contains('active');

      // Снимаем active со всех
      mobileHasSubMenu.forEach(item => item.classList.remove('active'));

      // Если элемент не был активен — активируем
      if (!isActive) {
        el.classList.add('active');
      }
    });
  });
}
})

