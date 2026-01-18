const users = [
  {
    name: "Aarav Sharma",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
    bio: "Software engineer from Bengaluru who loves building scalable web applications."
  },
  {
    name: "Priya Verma",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600",
    bio: "UI/UX designer based in Delhi with a passion for minimal and accessible design."
  },
  {
    name: "Rohan Mehta",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600",
    bio: "Data analyst from Mumbai interested in turning numbers into meaningful insights."
  },
  {
    name: "Ananya Singh",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600",
    bio: "Content strategist and writer from Lucknow who enjoys storytelling and research."
  },
  {
    name: "Kunal Gupta",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600",
    bio: "Full-stack developer from Pune exploring cloud technologies and DevOps."
  },
  {
    name: "Neha Kapoor",
    image: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=600",
    bio: "Digital marketer from Chandigarh focused on SEO, branding, and growth strategies."
  },
  {
    name: "Vikram Patel",
    image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=600",
    bio: "Product manager from Ahmedabad with experience in agile teams and startups."
  }
];

//saare user show krwana
//filter krna har baar ip krne par


 function showUsers(arr) {


    arr.forEach(function(user){

        // Create card
        const card = document.createElement("div");
        card.classList.add("card");

        // Create image
        const img = document.createElement("img");
        img.classList.add("bg-img");
        img.src = user.image;

        // Create blur layer
        const blurLayer = document.createElement("div");
        blurLayer.style.backgroundImage = `url(${user.image})`;
         blurLayer.classList.add("blurred-layer");
        // Create content
        const content = document.createElement("div");
        content.classList.add("content");

        const heading = document.createElement("h3");
        heading.textContent = user.name;

        const para = document.createElement("p");
        para.textContent = user.bio;

        content.appendChild(heading);
        content.appendChild(para);

        card.appendChild(img);
        card.appendChild(blurLayer);
        card.appendChild(content);
        
        document.querySelector(".cards").appendChild(card);
    });
}
showUsers(users);


let inp=document.querySelector(".inp");
inp.addEventListener("input", function(){
 let newUsers= users.filter((user) => {
    return user.name.startsWith(inp.value);
  });
  document.querySelector(".cards").innerHTML="";
  showUsers(newUsers);
});


