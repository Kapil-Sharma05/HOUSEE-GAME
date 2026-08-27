let recentnumbers = [];

let arr = [];

// 1 se 90 tak array
for (let i = 1; i <= 90; i++) {
    arr.push(i);
}

let main = document.getElementById("main");
let btn = document.getElementById("btn");

// Boxes banana
for (let i = 1; i <= 90; i++) {
    let box = document.createElement("div");
    box.classList.add("box");
    box.id = "box-" + i;
    box.innerText = i;
    main.appendChild(box);
}

// Button Click
btn.addEventListener("click", () => {

    if (arr.length === 0) {
        alert("Game Over");
        return;
    }

    btn.disabled = true;

    let timer = document.getElementById("timer");
    let countdown = 3;

    timer.classList.add("timercss");
    timer.innerText = `00:0${countdown}`;

    let interval = setInterval(() => {

        countdown--;

        if (countdown > 0) {
            timer.innerText = `00:0${countdown}`;
        } else {

            clearInterval(interval);

            timer.innerText = "";
            timer.classList.remove("timercss");

            btn.disabled = false;

            // Random Number
            let randomIndex = Math.floor(Math.random() * arr.length);
            let number = arr[randomIndex];

            arr.splice(randomIndex, 1);

            // Show Card
            let show = document.getElementById("showcards");
            show.innerHTML = number;
            show.classList.add("stylecard");

            // Red Color
            document.getElementById("box-" + number).classList.add("red");

            // Recent Numbers3
            recentnumbers.push(number);

            if (recentnumbers.length > 4) {
                recentnumbers.shift();
            }

            document.getElementById("ResentNumber").innerHTML =
                recentnumbers.join(", ");

        }

    }, 1000);

});


// ================= RESET =================

let resetbtn = document.getElementById("Reset");

resetbtn.addEventListener("click", () => {

    // Show Card Clear
    document.getElementById("showcards").innerHTML = "";

    // Timer Clear
    document.getElementById("timer").innerHTML = "";

    // Recent Number Clear
    recentnumbers = [];
    document.getElementById("ResentNumber").innerHTML = "";

    // Array Reset
    arr = [];

    for (let i = 1; i <= 90; i++) {
        arr.push(i);
    }

    // Remove Red Color
    let boxes = document.getElementsByClassName("box");

    for (let i = 0; i < boxes.length; i++) {
        boxes[i].classList.remove("red");
    }

});





// // console.log("hello"\
// // const numbers = [
// //   1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
// //   11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
// //   21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
// //   31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
// //   41, 42, 43, 44, 45, 46, 47, 48, 49, 50,
// //   51, 52, 53, 54, 55, 56, 57, 58, 59, 60,
// //   61, 62, 63, 64, 65, 66, 67, 68, 69, 70,
// //   71, 72, 73, 74, 75, 76, 77, 78, 79, 80,
// //   81, 82, 83, 84, 85, 86, 87, 88, 89, 90
// // ];
// let recentnumbers = [];
// let arr = [];
// for (let i = 1; i <= 90; i++) {
//   arr.push(i);
// }

// // console.log(arr)

// let main = document.getElementById("main");
// let btn = document.getElementById("btn");

// // let div = document.createElement("div")
// // console.log(div)

// for (let i = 1; i <= 90; i++) {
//   let box = document.createElement("div");
//   // console.log(box)
//   main.appendChild(box);
//   box.classList.add("box");
//   box.id = "box-" + i;
//   box.innerText = `${i}`;
// }

// // btn.appendChild=("main")
// // console.log(btn)\

// // btn.addEventListener("click", () => {

// //     let number = 45;

// //     recentNumbers.push(number);

// //     if (recentNumbers.length > 5) {
// //         recentNumbers.shift();
// //     }

// //     document.getElementById("ResentNumber").innerHTML =
// //         recentNumbers.join(", ");

// // });

// let number;
// btn.addEventListener("click", () => {
//   btn.Disabled = true;
//   let count = document.getElementById("timer");
//   // console.log(count)
//   countdown = 3;
//   count.innerText = `00:0${countdown}`;
//   count.classList.add("timercss");

//   let timeout = setInterval(() => {
//     countdown--;
//     if (countdown > 0) {
//       count.innerText = `00:0${countdown}`;
//     } else {
//       clearInterval(timeout);
//       count.innerText = "";
//       count.classList.remove("timercss");
//       btn.Disabled = false;
//     }
//   }, 1000);

//   // const time = setInterval(()=>{
//   //    let resentnumber = document.getElementById("ResentNumber")
//   //     // console.log(resentnumber)
//   //     for(let i = 1;i<=arr.length;i++)
//   //     {
//   //         resentnumber.innerHTML = `${number}`
//   //         arr.splice(number,5)
//   //         clearInterval(time)
//   //     }
//   // },3000)
//   // console.log(time)

//   let randomnumber = Math.floor(Math.random() * arr.length);
//   //   console.log(randomnumber)
//   let number = arr[randomnumber];
//   // console.log(number)
//   // let boxes = document.getElementById("box");
//   // console.log(boxes);
//   // document.getElementById("box-"+number).classList.add("red")
//   arr.splice(randomnumber, 1);

//   let resentnumber = document.getElementById("ResentNumber");
//   const time = setInterval(() => {
//     recentnumbers.push(number);
//     if (recentnumbers.length > 5) {
//       recentnumbers.shift();
//     }
//     resentnumber.innerText = recentnumbers.join(",");
//     console.log(recentnumbers);
//       clearInterval(time);

//   }, 3000);

//   // console.log(arr)

//   let show = document.getElementById("showcards");
//   // console.log(show)
//   const showtime = setInterval(() => {
//     show.innerHTML = `${number}`;
//     clearInterval(showtime);
//   }, 3000);

//   // console.log(show.innerText);

//   let boxes = document.getElementById("box-" + number);

//   const boxestime = setInterval(() => {
//     for (let i = 1; i <= arr.length; i++) {
//       if (show.length === number[i]) {
//         // console.log("check");
//         // boxes.style.backgroundColor="red";
//         boxes.classList.add("red");
//         clearInterval(boxestime);
//       }
//     }
//   }, 3000);

//   show.classList.add("stylecard");

//   // if(arr.length == 0)
//   // {
//   //     console.log(alert("number is complated"))

//   // }
// });

// let resetbtn = document.getElementById("Reset");

// resetbtn.addEventListener(
//   "click",
//   () => {
//     document.getElementById("showcards").innerHTML = "";
//     let resentnumber = document.getElementById("ResentNumber");
//     console.log(resentnumber);
//     resentnumber.innerHTML = ""

   
//     recentnumbers.classList.remove="red"
//     arr = [];

//     for (let i = 1; i <= 90; i++) {
//       arr.push(i);
//     }
//     let boxes = document.getElementsByClassName("box");

//     for (let i = 0; i < boxes.length; i++) {
//         boxes.classList.remove("red");

//       }
      

//     });

  