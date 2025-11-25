//   FOOTER HERE 
let Footer  = document.querySelector("footer"),
Footer__text = Footer.querySelector("h6");




window.addEventListener("load",()=>{

    let date__here = new Date().getFullYear();

    Footer__text.innerHTML = `&copy;  all rights reserved by Baher Ali  ${date__here} `;



}) ;






// LOADING START HERE 
// LOADING PAGE HERE 
let Loading = document.querySelector(".loading");


setTimeout(()=>{

    Loading.classList.add("active");


},1000)



// START SCROLLBAR BTN 
// scroll 
window.addEventListener('scroll',()=>{
  let Nav = document.querySelector("nav");
    if(this.scrollY >= 25)
    {
        Nav.style.opacity= 0.8;
        // console.log('it is okay here ')
    }
    else
    {
        Nav.style.opacity= 1;
        // console.log('it is not  okay here ')

    }

    // scroll btn
    let BtnScroll = document.querySelector(".scroll-btn");  

    

    
  
    if(this.scrollY >= 650)
    {
        BtnScroll.classList.add("show-bb");
       
        
    }
    else
    {
        BtnScroll.classList.remove('show-bb');

    }


});




// START GALLERY POPUPS 


const GALLERY = document.querySelector(".gallery"),
CUT__BTN = document.querySelector(".cut__content"),
GALLERY__CLOSE__BTN  = GALLERY.querySelector(".gallery__close");







CUT__BTN.addEventListener("click",()=>{


    if(GALLERY.classList.contains("active")){
        GALLERY.classList.remove("active");
       
       


    }else{
           GALLERY.classList.add("active");
          
             
    }






})




GALLERY__CLOSE__BTN.addEventListener("click",()=>{

  if(GALLERY.classList.contains("active")){
        GALLERY.classList.remove("active");
       


    }else{
           GALLERY.classList.add("active");
             
             
    }
    



})









// END GALLERY POPUPS



// START POPUPS NEWS HERE
const News = document.querySelector(".news");


setInterval(()=>{

    News.classList.add("active");


},6000)





// END POPUPS NEWS HERE 