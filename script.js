let form = document.querySelector("form");
let input = document.querySelectorAll("input");
let main = document.querySelector("#main");

form.addEventListener("submit", function (dets) {
         dets.preventDefault();

         let card = document.createElement("div");
         card.classList.add("card");
         

         let profile = document.createElement("div");
         profile.classList.add("profile");

       
         let img = document.createElement("img");
  img.setAttribute("src", input[0].value);
 

         let h3 = document.createElement("h3");
         h3.textContent =  input [1].value;
         let h5 = document.createElement("h5");
         h5.textContent =  input [2].value;
         let p = document.createElement("p");
         p.textContent =  input [3].value;


         profile.appendChild(img);
         card.appendChild(profile);


         card.appendChild(h3);
         card.appendChild(h5);
         card.appendChild(p);



  main.appendChild(card);
  
  input.forEach(function (inp) {
    if (inp.type !== "submit") {
          inp.value = "";
    }
  });
});

 










































































































// let btn = document.querySelector("#btn");
//  let file = document.querySelector("#file");

// btn.addEventListener("click", function () {
//          file.click();
// });

// file.addEventListener("change", function (dets) {
//          const file = dets.target.Files[0];
//          if (file) {
//                   btn.textContent = file.name;
//          }
// });


// let h1 = document.querySelector("h1");

// window.addEventListener("keydown", function (dets) {
//          if (dets.key === " ") {
//                   h1.textContent = "spc";
//          } else {
//              h1.textContent = dets.key;       
//         }
       
// });



















































































// change event tab chalta hai jab aapka kio input select ya textarea mein kio change hojaaye

// let sel = document.querySelector("select");
// let device = document.querySelector("#device");


// sel.addEventListener("change", function (dets) {
//          device.textContent = `${dets.target.value} Device Selected`; 
// });























// let btn = document.querySelector("#btn");
// btn.addEventListener("click", function () {
//          btn.style.color = "Red";

//            console.log("button click");
// });
  //  click events //




















// let input = document.querySelector("input");

// input.addEventListener("input", function (dets) {
//          if (dets.data !== null) {
//           console.log(dets.data);
//          }
         
// });
    
  // jab bhi input lena hoga to tab bhi inputlistener events //

 



























































// let p = document.querySelector("p");

//        function dblclick () { 
//            p.style.color = "blue";
//        }
      
// p.addEventListener("dblclick", dblclick);
// p.removeEventListener("dblclick", dblclick);
// event removeEventListener ko use krka event ko renove krna 


//  let p = document.querySelector("p");
//  p.addEventListener("dblclick", function () {
//           p.style.color = "blue";
//         });
// addEventListener pe  double click  krna pe event hota hai 


// let p = document.querySelector("p");
// p.addEventListener("click", function () {
//          p.style.color = "blue";
//          });
// addEventListener sa hmm ak bar click krka color change kr skta hai //

