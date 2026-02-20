// {// // this keyword

// // // let obj = {
// // //     name: "rafi",
// // //     age: "22",
// // //     wife: "shumona",
// // //     details: function() {
// // //         console.log(this);
// // //     }
// // // };


// // // document.querySelector("h1").addEventListener("click", function() {
// // //     this.style.color = "red";
// // // });

// // let obj = {
// //     name: "rafi",
// // };

// // abcd = function(a, b, c) {
// //     console.log(this, a, b, c);
// // }
// // // abcd.apply(obj, [1, 2, 3]);

// // let fnc = abcd.bind(obj, 1, 2, 3);
// // fnc();
// }

let form = document.querySelector("form");
let userName = document.getElementById("name");
let role = document.getElementById("role");
let bio = document.getElementById("bio");
let photourl = document.getElementById("photourl");

let cardBox = document.querySelector(".users");


const userManager = {
    users: [],
    init: function() {
        form.addEventListener("submit", this.subimtForm.bind(this));
    },
    subimtForm: function(e) {
        e.preventDefault();
        this.addUsers();
    },
    addUsers: function() {
        this.users.push({
            userName: userName.value,
            role: role.value,
            bio: bio.value,
            photourl: photourl.value,
        });
        form.reset();

        this.renderUi();
    },
    renderUi: function() {
        cardBox.innerHTML = "";
        this.users.forEach(function(user, index) {
            const card = document.createElement("div");
            card.className = "user";

            const imageDiv = document.createElement("div");
            imageDiv.className = "image";
            
            const img = document.createElement("img");
            img.className = "img";
            img.src = user.photourl;

            const heading = document.createElement("h2");
            heading.className = "heading";
            heading.textContent = user.userName;

            const status = document.createElement("p");
            status.className = "status";
            status.textContent = user.role;

            const details = document.createElement("p");
            details.className = "details";
            details.textContent = user.bio;

            imageDiv.appendChild(img);
            card.appendChild(imageDiv);
            card.appendChild(heading);
            card.appendChild(status);
            card.appendChild(details);

            cardBox.appendChild(card);
        })
    },
}

userManager.init();