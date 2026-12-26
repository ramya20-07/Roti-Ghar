const cats=[["All","ಎಲ್ಲಾ"],["Starters","ಸ್ಟಾರ್ಟರ್ಸ್"],["Soup","ಸೂಪ್"],["Breads","ರೋಟಿಗಳು"],["Curries","ಕರಿಗಳು"],["Rice","ಅನ್ನ"],["Desserts","ಸಿಹಿ"]];
const dishes=[
[1,"paneer-tikka","Paneer Tikka","ಪನೀರ್ ಟಿಕ್ಕಾ",140],[1,"gobi-manchurian","Gobi Manchurian","ಗೋಬಿ ಮಂಚೂರಿಯನ್",80],[1,"seekh-kebab","Veg Seekh Kebab","ವೆಜ್ ಸೀಖ್ ಕಬಾಬ್",120],
[2,"tomato-soup","Tomato Soup","ಟೊಮೇಟೊ ಸೂಪ್",60],
[3,"butter-naan","Butter Naan","ಬಟರ್ ನಾನ್",40],[3,"tandoori-roti","Tandoori Roti","ತಂದೂರಿ ರೋಟಿ",25],[3,"kulcha","Stuffed Kulcha","ಸ್ಟಫ್ಡ್ ಕುಲ್ಚಾ",50],
[4,"paneer-butter-masala","Paneer Butter Masala","ಪನೀರ್ ಬಟರ್ ಮಸಾಲಾ",140],[4,"kadai-paneer","Kadai Paneer","ಕಡಾಯಿ ಪನೀರ್",140],[4,"dal-tadka","Dal Tadka","ದಾಲ್ ತಡ್ಕಾ",90],
[5,"veg-biryani","Veg Biryani","ವೆಜ್ ಬಿರಿಯಾನಿ",110],[5,"jeera-rice","Jeera Rice","ಜೀರಾ ರೈಸ್",90],
[6,"gulab-jamun","Gulab Jamun with Ice Cream","ಐಸ್ ಕ್ರೀಂ ಜೊತೆ ಗುಲಾಬ್ ಜಾಮೂನ್",60],[6,"carrot-halwa","Carrot Halwa with Ice Cream","ಐಸ್ ಕ್ರೀಂ ಜೊತೆ ಕ್ಯಾರೆಟ್ ಹಲ್ವಾ",70],[6,"chocolate-shake","Chocolate Milkshake","ಚಾಕೊಲೇಟ್ ಮಿಲ್ಕ್‌ಶೇಕ್",80]];
// Add candid photos here: ["images/moment-1.jpg","English caption","ಕನ್ನಡ ಶೀರ್ಷಿಕೆ"]
const moments=[];
const $=s=>document.querySelector(s);
let kn=false,cat=0;
try{kn=localStorage.getItem("lang")==="kn"}catch(e){}
function card(src,name,price){return `<figure><img src="${src}" alt="${name}" loading="lazy"><figcaption><span>${name}</span>${price?`<b>₹${price}</b>`:""}</figcaption></figure>`}
function render(){
document.documentElement.lang=kn?"kn":"en";
document.querySelectorAll("[data-kn]").forEach(e=>{e.dataset.en||=e.textContent;e.textContent=kn?e.dataset.kn:e.dataset.en});
$("#lang").textContent=kn?"English":"ಕನ್ನಡ";
$("#tabs").innerHTML=cats.map((c,i)=>`<button class="${i===cat?"on":""}" data-i="${i}">${c[+kn]}</button>`).join("");
$("#dishes").innerHTML=dishes.filter(d=>!cat||d[0]===cat).map(d=>card(`images/${d[1]}.jpg`,d[kn?3:2],d[4])).join("");
$("#shots").innerHTML=moments.length?moments.map(m=>card(m[0],m[kn?2:1])).join(""):`<p>${kn?"ಫೋಟೋಗಳು ಶೀಘ್ರದಲ್ಲಿ":"Photos coming soon"}</p>`;
}
$("#tabs").onclick=e=>{if(e.target.dataset.i){cat=+e.target.dataset.i;render()}};
$("#lang").onclick=()=>{kn=!kn;try{localStorage.setItem("lang",kn?"kn":"en")}catch(e){}render()};
const menuOpen=o=>{$("#nav").classList.toggle("open",o);$("#burger").setAttribute("aria-expanded",o)};
$("#burger").onclick=()=>menuOpen(!$("#nav").classList.contains("open"));
$("#nav").onclick=e=>{if(e.target.tagName==="A")menuOpen(false)};
render();
