let products = [
    {
        id: 1,
        title:"BETSELLER",
        image:"./images/PRODUCT1.png",
        price:1200,
        desc:"Trendy models of our experts, for the love of your life selected"
    },

     {
        id: 2,
        title:"SOLITAIRE",
        image:"./images/qq.png",
        price:1200,
        desc:"Trendy models of our experts, for the love of your life selected"
    },

 {
        id: 3,
        title:"PLATINUM",
        image:"./images/cc.png",
        price:1200,
        desc:"Trendy models of our experts, for the love of your life selected"
    },
                {
        id: 4,
        title:"CHEAP",
        image:"./images/aa.png",
        price:1200,
        desc:"Trendy models of our experts, for the love of your life selected"
    },


]
let category = document.querySelector(".products");
let show = products.map((data) => {
    return`
    <div class="cart">
                    <img src="${data.image}" alt="">
                    <span>${data.title}</span>
                    <p>Trendy models of our experts, for the love of your life selected</p>
                    <button>Discover now</button>
                </div>`
});
category.innerHTML = show.join("");




let pro = [
    {
       id: 1,
       title:"123GOLD",
       image:"./images/1.png",
       price:1200,
       desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-" 
    },
    {
       id: 2,
       title:"123GOLD",
       image:"./images/2.png",
       price:1200,
       desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-" 
    },
    {
       id: 3,
       title:"123GOLD",
       image:"./images/3.png",
       price:1200,
       desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-" 
    },
    {
       id: 4,
       title:"123GOLD",
       image:"./images/4.png",
       price:1200,
       desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-" 
    },
    {
       id: 5,
       title:"123GOLD",
       image:"./images/5.png",
       price:1200,
       desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-" 
    },
    {
       id: 6,
       title:"123GOLD",
       image:"./images/6.png",
       price:1200,
       desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-" 
    },
    {
       id: 7,
       title:"123GOLD",
       image:"./images/7.png",
       price:1200,
       desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-" 
    },
    {
       id: 8,
       title:"123GOLD",
       image:"./images/8.png",
       price:1200,
       desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-" 
    },
    {
       id: 9,
       title:"123GOLD",
       image:"./images/9.png",
       price:1200,
       desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-" 
    },
    {
       id: 10,
       title:"123GOLD",
       image:"./images/10.png",
       price:1200,
       desc:"Gold 585 | 0,100 ct. | tw, si€ 365,-" 
    }
];

let cat = document.querySelector(".pro");
let shows = pro.map((data) => {
    return `
    <div class="card">
        <img src="${data.image}" alt="">
        <span>${data.title}</span>
        <p>${data.desc}</p>
    </div>`;
});
cat.innerHTML = shows.join("");
// -------------------------------------------------------------------

let open = document.querySelector(".open");
let close = document.querySelector(".close");
let modal = document.querySelector(".modal");


open.onclick = function() {
   modal.style.display = "block"
}

close.onclick = function() {
   modal.style.display = "none"
}





