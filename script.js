let users = [
  {
    name: "amisha rathore",
    pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488d6c002.jpg",
    bio: "silent chaos in a loud world 🌑🖤 | not for everyone",
  },
  {
    name: "kiara mehta",
    pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg",
    bio: "main character energy 🎬 | coffee > everything ☕✨",
  },
  {
    name: "isha oberoi",
    pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg",
    bio: "walking through dreams in doc martens ☁️🖤 | late night thinker",
  },
  {
    name: "Ojin Oklawa",
    pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
    bio: "too glam to give a damn 💅 | filter free soul",
  },
  {
    name: "ananya singh",
    pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    bio: "a little chaos, a lot of art 🎨✨ | just vibes",
  },
  {
    name: "tanay rawat",
    pic: "https://i.pinimg.com/736x/9b/78/b9/9b78b95425278ee37e88869b8c5fb2c6.jpg",
    bio: "don’t text, just vibe 🫥 | soft heart, sharp mind",
  },
  {
    name: "mohit chhabra",
    pic: "https://i.pinimg.com/736x/22/8b/cf/228bcf5a0800f813cd1744d4ccbf01ea.jpg",
    bio: "aesthetic overload 📸🕊️ | living in lowercase",
  },
];

function showUser(arr){
    arr.forEach(function(user) {
        
        // create outer card 
         const card = document.createElement("div");
         card.classList.add("card");

         // create img in card
         const img = document.createElement("img");
         img.src = user.pic
         img.classList.add("bg-img");

         // create blur div
         const blur = document.createElement("div");
         blur.style.backgroundImage = `url(${user.pic})`;
         blur.classList.add("blurred-layer");

         // create content div 
         const content = document.createElement("div");
         content.classList.add("content");

         // create h3 tag
          const h3 = document.createElement("h3");
          h3.textContent = user.name;

          // create paragraph tag

          const para = document.createElement("p");
          para.textContent = user.bio;


          // append h3 and para in content
          content.appendChild(h3);
          content.appendChild(para);
          //append blur,content,img in card
          card.appendChild(img);
          card.appendChild(blur);
          card.appendChild(content);

          // finally append card in body tag
           document.querySelector(".cards").appendChild(card);

    });
}
showUser(users);
let input  = document.querySelector(".inp");
input.addEventListener("input",function(){
    let newUser = users.filter((user)=>{
        return user.name.startsWith(input.value);
    })
    document.querySelector(".cards").innerHTML ="";
    showUser(newUser);
})