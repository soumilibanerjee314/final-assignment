/* ===== HOSSHI RAMEN — MENU DATA =====
   Edit prices/items here only. Each price = {l: label, v: rupees}.
   img = file in assets/images (null → illustrated fallback).
   Only the ramen items have photos. */
const MENU_CATEGORIES = ["Starters","Ramen","Udon","Rice Bowls","Bento","Sushi","Salads","Desserts","Beverages","Add-ons"];
const MENU = [
 {c:"Starters",n:"Chicken Popcorn",img:null,d:"Bite-sized crispy chicken.",p:[{l:"Medium",v:119},{l:"Large",v:199}]},
 {c:"Starters",n:"Karaage",img:null,d:"Japanese-style crispy fried chicken, garnished with spring onion and sesame.",p:[{l:"Medium",v:159},{l:"Large",v:239}]},
 {c:"Starters",n:"Teriyaki Chicken Wings",img:null,d:"Chicken wings in a glossy teriyaki glaze.",p:[{l:"Medium",v:149},{l:"Large",v:269}]},
 {c:"Starters",n:"Cream Mushroom Korokke",img:null,d:"Japanese croquette with a silky béchamel and mushroom centre, coated in panko and deep-fried.",p:[{v:266}]},
 {c:"Starters",n:"Yaki Onigiri",img:null,d:"Grilled rice balls brushed with a savoury glaze and seared until golden and crunchy.",p:[{v:159}]},
 {c:"Starters",n:"Teriyaki Shiitake Mushrooms",img:null,d:"Earthy shiitake caps in a sweet-savoury teriyaki glaze. 4 pieces.",p:[{v:249}]},
 {c:"Ramen",n:"Miso Ramen",img:"miso-ramen",d:"A rich, savoury, comforting miso broth with ramen noodles, chicken chashu and ajitsuke tamago.",p:[{l:"Medium",v:365},{l:"Large",v:699}]},
 {c:"Ramen",n:"Shio Ramen",img:"shio-photo",d:"A traditional salt-based ramen with a clear, aromatic broth, chicken chashu and ajitsuke tamago.",p:[{l:"Medium",v:365},{l:"Large",v:699}]},
 {c:"Ramen",n:"Tantanmen Ramen",img:"tantanmen-photo",d:"A rich, creamy and spicy ramen with chewy noodles and chicken chashu.",p:[{v:429}]},
 {c:"Udon",n:"Curry Udon",img:null,d:"Thick, chewy udon in a savoury Japanese curry broth, topped with crispy katsu strips.",p:[{v:375}]},
 {c:"Udon",n:"Yaki Udon",img:null,d:"Pan-grilled thick udon stir-fried with crisp vegetables in a sweet-savoury glaze.",p:[{v:275}]},
 {c:"Rice Bowls",n:"Chicken Katsu Rice",img:null,d:"Crispy panko chicken cutlet on steamed rice with tonkatsu sauce, habanero sauce and scallions.",p:[{v:257}]},
 {c:"Rice Bowls",n:"Tofu Katsu Rice",img:null,d:"Crispy panko cutlet on steamed rice with tonkatsu sauce, habanero sauce and scallions.",p:[{v:249}]},
 {c:"Bento",n:"Teriyaki Tofu Bento",img:null,d:"Glazed pan-seared tofu served over seasoned rice with a fresh salad.",p:[{v:491}]},
 {c:"Bento",n:"Tsukune Bento",img:null,d:"Savoury glazed meatballs served over white rice, with boiled egg and pickles.",p:[{v:519}]},
 {c:"Bento",n:"Ebi Tempura Bento",img:null,d:"Golden, crispy tempura served with rice, egg and sides.",p:[{v:519}]},
 {c:"Sushi",n:"Tamago Maki Sushi",img:null,d:"Maki made with short-grain sushi rice and a simple, hand-picked filling.",p:[{l:"4 pcs",v:295},{l:"8 pcs",v:555}]},
 {c:"Sushi",n:"Shiitake Mushroom Maki Sushi",img:null,d:"Hand-rolled maki with shiitake filling, spring onion and homemade chilli sauce.",p:[{l:"4 pcs",v:339},{l:"8 pcs",v:639}]},
 {c:"Salads",n:"Mixed Salad",img:null,d:"A fresh mixed salad.",p:[{v:79}]},
 {c:"Salads",n:"Wakame Salad",img:null,d:"Japanese seaweed salad.",p:[{v:159}]},
 {c:"Desserts",n:"Hosshi Miso Vanilla",img:null,d:"Vanilla ice cream with a miso-caramel twist.",p:[{v:189}]},
 {c:"Desserts",n:"Classic Tiramisu",img:null,d:"Layered coffee-soaked sponge and cream, dusted with cocoa.",p:[{v:249}]},
 {c:"Beverages",n:"Coffee",img:null,d:"Served in a cocoa-dusted cup.",p:[{v:99}]},
 {c:"Beverages",n:"Chocolate Coffee",img:null,d:"Coffee with chocolate.",p:[{v:119}]},
 {c:"Beverages",n:"Cinnamon Apple Tea",img:null,d:"A warm, spiced apple tea.",p:[{v:69}]},
 {c:"Beverages",n:"Green Tea",img:null,d:"Classic Japanese green tea.",p:[{v:39}]},
 {c:"Add-ons",n:"Chilli Garlic Sauce",img:null,d:"",p:[{v:33}]},
 {c:"Add-ons",n:"Ajitama",img:null,d:"Marinated egg.",p:[{v:45}]},
 {c:"Add-ons",n:"Nori",img:null,d:"Seaweed, 2 pieces.",p:[{v:25}]},
 {c:"Add-ons",n:"Kimchi",img:null,d:"",p:[{v:69}]}
];
