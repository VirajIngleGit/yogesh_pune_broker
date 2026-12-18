// Yogesh Ingale Real Estate — customise the contact details below before publishing.
const CONTACT = {
  phone: "", // Example: "919876543210" (country code + number, digits only)
  email: ""  // Example: "hello@example.com"
};

const locations = [
  ["Kharadi","East Pune","City locality"],["Viman Nagar","East Pune","City locality"],["Wagholi","East Pune","Town / suburb"],["Hadapsar","East Pune","City locality"],["Mundhwa","East Pune","City locality"],["Chandan Nagar","East Pune","City locality"],["Keshav Nagar","East Pune","Neighbourhood"],["Manjari","East Pune","Village / suburb"],["Loni Kalbhor","East Pune","Village / town"],["Phursungi","East Pune","Village / suburb"],["Fursungi","East Pune","Also written Phursungi"],["Koregaon Park","Central Pune","City locality"],["Kalyani Nagar","Central Pune","City locality"],["Camp","Central Pune","City locality"],["Deccan","Central Pune","City locality"],["Shivajinagar","Central Pune","City locality"],["Kothrud","West Pune","City locality"],["Bavdhan","West Pune","Suburb"],["Warje","West Pune","City locality"],["Baner","West Pune","City locality"],["Balewadi","West Pune","City locality"],["Aundh","West Pune","City locality"],["Pashan","West Pune","City locality"],["Wakad","West Pune","PCMC locality"],["Hinjawadi","West Pune","IT / residential hub"],["Tathawade","West Pune","PCMC locality"],["Punawale","West Pune","PCMC locality"],["Ravet","West Pune","PCMC locality"],["Pimpri","West Pune","PCMC city"],["Chinchwad","West Pune","PCMC city"],["Akurdi","West Pune","PCMC locality"],["Nigdi","West Pune","PCMC locality"],["Moshi","West Pune","PCMC locality"],["Charholi","West Pune","Village / PCMC fringe"],["Dhanori","East Pune","City locality"],["Lohegaon","East Pune","Village / suburb"],["Yerawada","Central Pune","City locality"],["Kondhwa","South Pune","City locality"],["NIBM","South Pune","Neighbourhood"],["Undri","South Pune","Suburb"],["Mohammadwadi","South Pune","Suburb"],["Wanowrie","South Pune","City locality"],["Bibwewadi","South Pune","City locality"],["Dhankawadi","South Pune","City locality"],["Katraj","South Pune","City locality"],["Ambegaon Budruk","South Pune","Suburb"],["Pisoli","South Pune","Village / suburb"],["Saswad","Pune District","Town"],["Jejuri","Pune District","Town"],["Uruli Kanchan","Pune District","Town"],["Yवत","Pune District","Village / town"],["Lonavala","Pune District","Hill town"],["Talegaon Dabhade","Pune District","Town"],["Chakan","Pune District","Industrial town"],["Rajgurunagar","Pune District","Town"],["Alandi","Pune District","Pilgrim town"],["Dehu","Pune District","Pilgrim town"],["Dehu Road","Pune District","Cantonment town"],["Daund","Pune District","Town"],["Baramati","Pune District","Town"],["Indapur","Pune District","Town"],["Bhor","Pune District","Town"],["Velhe","Pune District","Taluka area"],["Paud","Pune District","Village / town"],["Pirangut","Pune District","Industrial suburb"],["Lavale","Pune District","Village"],["Sus","West Pune","Village / suburb"],["Nande","West Pune","Village"],["Bhugaon","West Pune","Village / suburb"],["Maan","West Pune","Village"],["Marunji","West Pune","Village"],["Nere","West Pune","Village"],["Kiwale","West Pune","PCMC locality"],["Kasarwadi","West Pune","PCMC locality"],["Bhosari","West Pune","PCMC locality"],["Dighi","West Pune","PCMC locality"],["Mundhwa","East Pune","City locality"],["Theur","East Pune","Village"],["Kunjirwadi","East Pune","Village"],["Wadki","South Pune","Village"],["Fursungi","East Pune","Village / suburb"],["Kedagaon","Pune District","Village"],["Patas","Pune District","Village / town"],["Pargaon","Pune District","Village"],["Narayangaon","Pune District","Town"],["Manchar","Pune District","Town"],["Junnar","Pune District","Town"],["Otur","Pune District","Village / town"],["Shirur","Pune District","Town"],["Ranjangaon","Pune District","Industrial village"],["Koregaon Bhima","Pune District","Village"],["Wadebolhai","East Pune","Village"],["Awhalwadi","East Pune","Village"],["Kesnand","East Pune","Village"],["Bakori","East Pune","Village"],["Perne","East Pune","Village"],["Pimple Saudagar","West Pune","PCMC locality"],["Pimple Nilakh","West Pune","PCMC locality"],["Pimple Gurav","West Pune","PCMC locality"],["Sangvi","West Pune","PCMC locality"]
].filter((v,i,a)=>a.findIndex(x=>x[0]===v[0])===i);

const listings = [
 {id:1,title:"Contemporary 2 BHK Residence",location:"Kharadi",type:"Buy",kind:"2 BHK",price:"₹ — Price on request",meta:["2 BHK","Carpet area to verify","Parking to confirm"],img:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80",tag:"RESIDENTIAL"},
 {id:2,title:"Bright 1 BHK Apartment",location:"Wagholi",type:"Rent",kind:"1 BHK",price:"₹ — Rent on request",meta:["1 BHK","Furnishing to confirm","Visit by appointment"],img:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",tag:"FOR RENT"},
 {id:3,title:"Family Home Near Green Spaces",location:"Baner",type:"Buy",kind:"3 BHK",price:"₹ — Price on request",meta:["3 BHK","Area to verify","Amenities to confirm"],img:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80",tag:"RESIDENTIAL"},
 {id:4,title:"Modern Office / Work Space",location:"Viman Nagar",type:"Commercial",kind:"Commercial",price:"₹ — Quote on request",meta:["Office space","Area to confirm","Parking to confirm"],img:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",tag:"COMMERCIAL"},
 {id:5,title:"Open Plot Enquiry",location:"Pirangut",type:"Buy",kind:"Plot",price:"₹ — Price on request",meta:["Plot","Title check essential","Area to verify"],img:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",tag:"LAND"},
 {id:6,title:"Comfortable Rental Home",location:"Hadapsar",type:"Rent",kind:"2 BHK",price:"₹ — Rent on request",meta:["2 BHK","Furnishing to confirm","Availability to verify"],img:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",tag:"FOR RENT"}
];

const $ = s => document.querySelector(s);
const propertyGrid = $("#propertyGrid");
function renderProperties(filter="All", kind="All", loc="All") {
  const items = listings.filter(p=>(filter==="All"||p.type===filter)&&(kind==="All"||p.kind===kind)&&(loc==="All"||p.location===loc));
  propertyGrid.innerHTML = items.length ? items.map(p=>`
    <article class="property-card">
      <div class="property-photo" style="background-image:url('${p.img}')"><span class="property-badge">${p.tag}</span><button class="property-heart" aria-label="Enquire about ${p.title}" data-enquire="${p.id}">♡</button></div>
      <div class="property-body"><span class="property-place">⌖ ${p.location.toUpperCase()}</span><h3>${p.title}</h3><div class="property-meta">${p.meta.map(x=>`<span>${x}</span>`).join("")}</div><div class="property-bottom"><b class="property-price">${p.price}</b><button data-enquire="${p.id}">Enquire ↗</button></div></div>
    </article>`).join("") : `<div class="empty-state">No sample cards match those filters. Try another location or category.</div>`;
  $("#resultCount").textContent = `Showing ${items.length} sample ${items.length===1?"listing":"listings"}`;
}
function renderLocations(region="All", query="") {
 const q=query.trim().toLowerCase();
 const items=locations.filter(x=>(region==="All"||x[1]===region)&&(!q||x.join(" ").toLowerCase().includes(q)));
 $("#locationList").innerHTML=items.length?items.map(x=>`<div class="location-item"><span>${x[0]}</span><small>${x[2]}</small></div>`).join(""):`<p class="empty-state">No matching locations found.</p>`;
}
function populateLocationSelect(){
 const select=$("#searchLocation");
 [...new Set(locations.map(x=>x[0]))].sort().forEach(name=>{const o=document.createElement("option");o.value=name;o.textContent=name;select.appendChild(o);});
}
let activeFilter="All",activeRegion="All";
renderProperties();renderLocations();populateLocationSelect();
$("#year").textContent=new Date().getFullYear();

$("#propertyTabs").addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;$("#propertyTabs").querySelectorAll("button").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;renderProperties(activeFilter);});
$("#quickSearch").addEventListener("submit",e=>{e.preventDefault();activeFilter=$("#searchType").value;const kind=$("#searchProperty").value;const loc=$("#searchLocation").value;$("#propertyTabs").querySelectorAll("button").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderProperties(activeFilter,kind,loc);document.querySelector("#properties").scrollIntoView({behavior:"smooth"});});
$("#locationTabs").addEventListener("click",e=>{const b=e.target.closest("button[data-region]");if(!b)return;$("#locationTabs").querySelectorAll("button").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeRegion=b.dataset.region;renderLocations(activeRegion,$("#locationSearch").value);});
$("#locationSearch").addEventListener("input",()=>renderLocations(activeRegion,$("#locationSearch").value));
document.addEventListener("click",e=>{const b=e.target.closest("[data-enquire]");if(!b)return;const p=listings.find(x=>x.id===Number(b.dataset.enquire));$("#contact").scrollIntoView({behavior:"smooth"});$("#contactForm").elements.interest.value=p.type==="Rent"?"Renting a property":p.type==="Commercial"?"Commercial property":"Buying a property";$("#contactForm").elements.location.value=p.location;$("#contactForm").elements.message.value=`I'm interested in enquiring about: ${p.title} in ${p.location}. Please share verified details and availability.`;});
$("#contactForm").addEventListener("submit",e=>{
 e.preventDefault();const f=e.currentTarget;const d=Object.fromEntries(new FormData(f).entries());
 const message=`Hello Yogesh Ingale,\nMy name is ${d.name}.\nPhone: ${d.phone}\nRequirement: ${d.interest}\nBudget: ${d.budget}\nPreferred location: ${d.location||"Not specified"}\nDetails: ${d.message||"Not specified"}`;
 $("#formMessage").textContent="Your enquiry is ready. Choose WhatsApp or email in the next step if contact details are configured.";
 if(CONTACT.phone){window.open(`https://wa.me/${CONTACT.phone}?text=${encodeURIComponent(message)}`,"_blank","noopener");}
 else if(CONTACT.email){window.location.href=`mailto:${CONTACT.email}?subject=${encodeURIComponent("Property enquiry from website")}&body=${encodeURIComponent(message)}`;}
 else {const blob=new Blob([message],{type:"text/plain"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="property-enquiry.txt";a.click();URL.revokeObjectURL(a.href);$("#formMessage").textContent="Contact details are not configured yet. Your enquiry text has been downloaded as a .txt file. Add your WhatsApp number or email in script.js to enable direct enquiries.";}
});
const menu=$("#menuToggle"),nav=$("#mainNav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰";});
nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="☰";}});
