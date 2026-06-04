let inp  = document.querySelector("input");
let span  = document.querySelector("span");

inp.addEventListener("input", function () {
  let left = 20 - inp.value.length;
  span.textContent = left;

  if (left < 0) {
    span.style.color = "red";
  } else {
    span.style.color = "black";
  }
});









































































































// let a = document.querySelector(".a");
// let b = document.querySelector(".b");
// let c = document.querySelector(".c");
// let btn = document.querySelector(".button");


//   btn.addEventListener("click", function () {
//     console.log("button click");
    
// });

//      c.addEventListener("click", function () {
//   console.log("C click");
//      },true);
 
//          b.addEventListener("click", function () {
//   console.log("B click");
// });
        
//             a.addEventListener("click", function () {
//   console.log("A click");
//             },
//               true);






























































































// Event object  dets ma store of information // 
// let ab = document.querySelector("#ab");
// ab.addEventListener("click", function(dets){
//   console.log(dets);
// });

























// let abcd = document.querySelector("raj");



// window.addEventListener("mousemove", function (dets) {
//   raj.style.top = dets.clientY + "px";
//   raj.style.left = dets.clientX + "px";
// });

















// mouseover kiss element ma hover hota hai //
// let raj = document.querySelector("#raj");

// raj.addEventListener("mouseover", function () {
//   raj.style.background = "blue";
// });

// raj.addEventListener("mouseout", function () {
//   raj.style.background = "Red";
// });








































































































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

