document.addEventListener("DOMContentLoaded", function () {
   let bodyEl = document.body;
    	/*open mobile menu */
    const menuButton = document.querySelector('#menu-toggle');
    const mobileMenu = document.querySelector('#header-menu');
    
    menuButton.addEventListener('click', ()=> {
      
      if( menuButton.classList.contains('active')){
        menuButton.classList.remove('active');
        mobileMenu.classList.remove('active');
        bodyEl.classList.remove('lock');
        
      }else{
        menuButton.classList.add('active');
        mobileMenu.classList.add('active');
        bodyEl.classList.add('lock');
      }
    });
   
   const mobileHasSubMenu = mobileMenu.querySelectorAll('.has-drop-menu');
   if(mobileHasSubMenu.length>0){
    mobileHasSubMenu.forEach((el)=>{
      const elActive = mobileMenu.querySelector('.has-drop-menu.active');
      const elBtn = el.querySelector('.menu-list__btn');
      
      elBtn.addEventListener('click', ()=>{
        if( elActive){
          elActive.classList.remove('active');         
        }
        el.classList.toggle('active');
      })
    })
   }
})

