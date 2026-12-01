let items = [
  { namey: "Dubious food", pricey: 10.05, catgorey: ["all", "zelda"], imagey: "images/dooby.png", buy: 0, stocky: 99, desky: "yummy" },
  { namey: "Companaion cube", pricey: 99999.99, catgorey: ["all", "legendary", "portal"], imagey: "images/companion.jpeg", buy: 0, stocky: 10000000, desky: "The Enrichment Center is required to remind you that the Weighted Companion Cube cannot talk. In the event that it does talk The Enrichment Center asks you to ignore its advice." },
  { namey: "Leafeon", pricey: 4700.0, catgorey: ["all", "pokemon"], imagey: "images/leafy.jpg", buy: 0, stocky: 99, desky: "The best one ofc" },
  { namey: "Cake Sphere", pricey: 9.99, catgorey: ["all", "portal"], imagey: "images/shpere.png", buy: 0, stocky: 1, desky: "One 18.25 ounce package chocolate cake mix. One can prepared coconut pecan frosting. Three slash four cup vegetable oil. Four large eggs. One cup semi-sweet chocolate chips. Three slash four cups butter or margarine. One and two third cups granulated sugar. Two cups all purpose flower. Don't forget garnishes such as: Fish shaped crackers. Fish shaped candies. Fish shaped solid waste. Fish shaped dirt. Fish shaped ethyl benzene. Pull and peel licorice. Fish shaped volatile organic compounds and sediment shaped sediment. Candy coated peanut butter pieces, Shaped like fish. One cup lemon juice. Alpha resins. Unsaturated polyester resin. Fiberglass surface resins. And volatile malted milk impoundments. Nine large egg yolks. Twelve medium geosynthetic membranes. One cup granulated sugar. An entry called 'how to kill someone with your bare hands'. Two cups rhubarb, sliced. Two slash three cups granulated rhubarb. One tablespoon all-purpose rhubarb. One teaspoon grated orange rhubarb. Three tablespoons rhubarb, on fire. One large rhubarb. One cross borehole electro-magnetic imaging rhubarb. Two tablespoons rhubarb juice. Adjustable aluminum head positioner. Slaughter electric needle injector. Cordless electric needle injector. Injector needle driver. Injector needle gun. Cranial caps. And it contains proven preservatives, deep penetration agents, and gas and odor control chemicals that will deodorize and preserve putrid tissue." },
  { namey: "Hibbertopterus", pricey: 67.00, catgorey: ["all", "legendary"], imagey: "images/hibbertopterus.jpg", buy: 0, stocky: 69, desky: "Hibbertopterus is a genus of eurypterid, a group of extinct marine arthropods. Fossils of Hibbertopterus have been discovered in deposits ranging from the Devonian period in Belgium, Scotland and the United States to the Carboniferous period in Scotland, Ireland, the Czech Republic and South Africa. The type species, H. scouleri, was first named as a species of the significantly different Eurypterus by Samuel Hibbert in 1836. The generic name Hibbertopterus, coined more than a century later, combines his name and the Greek word πτερόν (pteron) meaning \"wing\". Hibbertopterus was the largest eurypterid within the stylonurine suborder, with the largest fossil specimens suggesting that H. scouleri could reach lengths around 180–200 centimetres (5.9–6.6 ft). Though this is significantly smaller than the largest eurypterid overall, Jaekelopterus, which could reach lengths of around 250 centimetres (8.2 ft), Hibbertopterus is likely to have been the heaviest due to its broad and compact body. Furthermore, trackway evidence indicates that the South African species H. wittebergensis might have reached lengths similar to Jaekelopterus.Like many other stylonurine eurypterids, Hibbertopterus fed through a method called sweep-feeding. It used its specialised forward-facing appendages (limbs), equipped with several spines, to rake through the substrate of the environments in which it lived in search for small invertebrates to eat, which it could then push towards its mouth. Though long hypothesised, the fact that eurypterids were capable of terrestrial locomotion was definitely proven through the discovery of a fossil trackway made by Hibbertopterus in Scotland. The trackway showed that an animal measuring around 160 centimetres (5.2 ft) had slowly lumbered across a stretch of land, dragging its telson (the posteriormost division of its body) across the ground after it. How Hibbertopterus could survive on land, however briefly, is unknown but it might have been possible through either its gills being able to function in air as long as they were wet or by the animal possessing a dual respiratory system, theorised to have been present in at least some eurypterids.Though sometimes, and often historically, treated as distinct genera, the hibbertopterid eurypterids Cyrtoctenus and Dunsopterus have been suggested to represent adult ontogenetic stages of Hibbertopterus. The features of fossils associated with these genera suggest that the sweep-feeding strategy of Hibbertopterus changed significantly over the course of its life, from simpler raking organs present in younger specimens to specialised comb-like organs capable of trapping prey (rather than simply pushing it towards the mouth) in adults." },
  { namey: "The man who speaks in hands", pricey: 0.69, catgorey: ["all", "undertale/deltarune"], imagey: "images/-12.jpg", buy: 0, stocky: 1, desky: "Let's get down to business and value, value the fun\nBrush those theories off now, our mystery mystery man\nAll those players never treat me right, they haven't seen\nWhat I truly meant in my old entry seventeen\nAye, we plunder root beer, and of course we plunder ale\nWe kidnapped all of Deltarune and stolen Undertale\nBut ho, we changed our targets, our heaven is in sight\nWе'll seal your home for good and take away your holy light" },
  { namey: "King Zora", pricey: 99.99, catgorey: ["all", "zelda"], imagey: "images/zora.jpg", buy: 0, stocky: 2, desky: "king zora. one for each verison." },
  { namey: "Bird that carries you over a disproportionally small gap", pricey: 9.99, catgorey: ["all", "undertale/deltarune"], buy: 0, imagey: "images/Bird_that_carries_you_over_a_disproporionally_small_gap.jpeg", stocky: 99, desky: "Bird that carries you over a disproportionally small gap" },
  { namey: "green seven", pricey: 50.99, catgorey: ["all", "legendary"], imagey: "images/legend.png", buy: 0, stocky: 8, desky: "iykyk" },
  { namey: "The Roaring", pricey: 24.99, catgorey: ["all", "undertale/deltarune"], imagey: "images/roary.webp", buy: 0, stocky: 1, desky: "When the LIGHT is subsumed by SHADOW\nWhen the FOUNTAINS fill the sky\nAll will fall into CHAOS.\nThe TITANS will take form from the FOUNTAINS\nAnd envelop the land in devastation.\nThe surviving Darkners, crushed by the darkness\nWill slowly, one by one, turn into statues...\nLeaving the Lightners to fend for themselves\nLost eternally in an endless night...\nIs that your idea of paradise?" },
  { namey: "Groose", pricey: 19.99, catgorey: ["all", "zelda"], imagey: "images/erm.webp", buy: 0, stocky: 1, desky: "please take him" },
  { namey: "Cave Johnson", pricey: 39.99, catgorey: ["all", "portal"], imagey: "images/Cave_johnson.webp", buy: 0, stocky: 8, desky: "you cant choose which of the 8 you get. have fun." },
  { namey: "egg", pricey: 0.99, catgorey: ["all", "undertale/deltarune"], imagey: "images/manbehindthetree.webp", buy: 0, stocky: 7, desky: "(There is a man behind the tree)\n (He offers you an Egg)\n (Take the Egg?)\n YES         NO\n(You recieved an Egg.)" },
  { namey: "liopleurodon", pricey: 1000.00, catgorey: ["all", "legendary"], imagey: "images/Liopleurodon.webp", buy: 0, stocky: 3, desky: "magical leopleurodonnn it will guide us to candy mountainnn" },
  { namey: "ralsei", pricey: 4.99, catgorey: ["all", "undertale/deltarune"], imagey: "images/doobie.jpg", buy: 0, stocky: 1, desky: "doobie." },
  { namey: "Weird Dog", pricey: 1.99, catgorey: ["all", "worthless", "undertale/deltarune"], imagey: "images/doge.jpeg", buy: 0, stocky: 1, desky: "smells like dog" },
  { namey: "MissingNo.", pricey: 24.0, catgorey: ["all", "pokemon"], imagey: "images/MissingNo.svg.webp", buy: 0, stocky: 9999, desky: "" },
  { namey: "Whalens Pokemon Taste", pricey: 4.99, catgorey: ["all", "worthless"], imagey: "images/huh.webp", buy: 0, stocky: 4, desky: "\"leafeon is the worst eeveelution\" -Whalen" },
  { namey: "Olivia's Sanity", pricey: 0, catgorey: ["all", "worthless"], imagey: "images/null.png", buy: 0, stocky: 0, desky: "3749 Hylan Blvd" },
  { namey: "whalen", pricey: -0.99, catgorey: ["all", "worthless"], imagey: "images/leafeon.jpg", buy: 0, stocky: 30, desky: "five bucks ill sell you his address" },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];


function addcarty(index) {
  if (items[index].stocky > 0) {
    (items[index].buy += 1);
    cart.push(items[index]);

    // 2. Save the updated cart array back to localStorage as a JSON string
    localStorage.setItem("cart", JSON.stringify(cart));

    items[index].stocky--;
  }
}

function showthingy() {

  const container = document.querySelector("#flex-container1");

  for (let i = 0; i < items.length; i++) {
    container.insertAdjacentHTML("beforeend",
      `<div class="flex-item paragraphy">
    <img class="imgflex" style="position:relative;" src="${items[i].imagey}" alt="fail">
    ${items[i].namey} 
    <br>
    <button class="remove-btn" onclick="removecarty(${i})"></button>
    $${items[i].pricey}

    <button class="add-btn" onclick="addcarty(${i})"></button>
    </p>
  </div>`
    );
  }
}


function showcart() {
  const container = document.querySelector("#flex-container2");
  container.innerHTML = "";

let cartwithcounts = []

if (cart.length>0)
{
  cartwithcounts.push(cart[0])
}

if (cart.length>1)
{
  for (let i = 1; i < cart.length; i++) {
    let found = false
    for(let j = 0; j < cartwithcounts.length; j++)
    {
      if (cartwithcounts[j].namey == cart[i].namey )
      {
        cartwithcounts[j].buy++; 
        found = true;
      }
    }
    
    if (!found)
    {
        cartwithcounts.push(cart[i])
    }
  }
}
  for (let i = 0; i < cartwithcounts.length; i++) {
    container.insertAdjacentHTML("beforeend",
      `<div class="flex-item paragraphy">
        <img class="imgflex" style="position:relative;" src="${cartwithcounts[i].imagey}" alt="fail">
        ${cartwithcounts[i].namey} x${cartwithcounts[i].buy}
      </div>`
    );
  }

  document.querySelector("#cart-total").textContent = `$${countCartTotal().toFixed(2)}`;
}

function countCartTotal() {
  return cart.reduce((total, item) => total + item.pricey, 0);
}

function removecarty(index) {
  const item = items[index];
  if (!item) return;

  const cartIndex = cart.findIndex((cartItem) => cartItem.namey === item.namey);
  if (cartIndex === -1) return;

  cart.splice(cartIndex, 1);
  item.buy = Math.max(0, item.buy - 1);
  item.stocky++;
  localStorage.setItem("cart", JSON.stringify(cart));
}
