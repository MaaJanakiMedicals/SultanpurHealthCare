// (function(){
 // const d=window.SITE_DATA||{};
 // const current=(location.pathname.split("/").pop()||"index.html").toLowerCase();
 // const links=[["Home","index.html"],["About","about.html"],["Services","services.html"],["Medicine Stock","products.html"],["Compliance","compliance.html"],["Contact","contact.html"]];
 // const header=`<div class="top-strip"><div class="container"><span>${d.tagline||""}</span><span>${d.address||""} · ${d.phone||""}</span></div></div>
 // <header><div class="container navbar"><a class="logo" href="index.html">✚ ${d.brand||"Healthcare"}<span> Centre</span></a><button class="menu-btn" id="menuBtn" aria-label="Open navigation" aria-expanded="false">☰</button><ul class="nav-links" id="navLinks">${links.map(([t,u])=>`<li><a href="${u}" class="${current===u?"active":""}">${t}</a></li>`).join("")}</ul></div></header>`;
 // const licences=(d.pharmacy?.licences||[]).map(x=>`<div class="footer-detail"><strong>${x.type}:</strong> ${x.number}</div>`).join("");
 // const gst=(d.gstRegistrations||[]).map((x,i)=>`<div class="footer-detail"><strong>GST Registration ${i+1}:</strong> ${x.gstin}<br>${x.business} · ${x.service}</div>`).join("");
 // const certificates=(d.certificates||[]).map(x=>`<li><a href="${x.file}" target="_blank" rel="noopener">${x.label}</a></li>`).join("");
 // const footer=`<footer class="site-footer"><div class="container"><div class="footer-grid">
 // <div><h3>${d.brand||"Healthcare Centre"}</h3><p>${d.tagline||""}</p><p style="margin-top:10px">${d.address||""}</p><p>${d.phone||""}<br>${d.email||""}</p><p style="margin-top:10px"><a href="${d.mapUrl||"#"}" target="_blank" rel="noopener">View Sultanpur location ↗</a></p></div>
 // <div><h4>Quick Links</h4><ul class="footer-links">${links.map(([t,u])=>`<li><a href="${u}">${t}</a></li>`).join("")}</ul></div>
 // <div><h4>Licence & Registration Numbers</h4><div class="footer-detail"><strong>Licence Holder:</strong> ${d.pharmacy?.licenceHolder||""}</div>${licences}<div class="footer-detail"><strong>Registered Pharmacist:</strong> ${d.pharmacy?.pharmacist?.registration||""}</div><h4 style="margin-top:16px">GST Registration(s)</h4>${gst}</div>
 // <div><h4>Certificates & Documents</h4><ul class="footer-links">${certificates}</ul><p style="margin-top:10px">Only current, genuine documents should be uploaded.</p></div>
 // </div><div class="footer-bottom"><span>© <span id="currentYear"></span> ${d.brand||"Healthcare Centre"}. All rights reserved.</span><span>Public pharmacy disclosure · Sultanpur, Uttar Pradesh</span></div></div></footer>
 // <a class="whatsapp-float" href="https://wa.me/${(d.whatsapp||"").replace(/\D/g,"")}" target="_blank" rel="noopener" aria-label="WhatsApp">✆</a>`;
 // document.addEventListener("DOMContentLoaded",()=>{
   // document.getElementById("siteHeader")?.insertAdjacentHTML("afterbegin",header);
   // document.getElementById("siteFooter")?.insertAdjacentHTML("afterbegin",footer);
   // const y=document.getElementById("currentYear");if(y)y.textContent=new Date().getFullYear();
   // const menu=document.getElementById("menuBtn"),nav=document.getElementById("navLinks");
   // menu?.addEventListener("click",()=>{const open=nav.classList.toggle("show");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰";});
   // document.querySelectorAll(".hero-slide").forEach((slide,i)=>{slide.setAttribute("aria-hidden",i===0?"false":"true");});
   // const slides=[...document.querySelectorAll(".hero-slide")],dots=[...document.querySelectorAll(".hero-dot")];
   // if(slides.length>1){let index=0,timer;const show=n=>{index=(n+slides.length)%slides.length;slides.forEach((s,i)=>{s.classList.toggle("active",i===index);s.setAttribute("aria-hidden",i===index?"false":"true")});dots.forEach((x,i)=>x.classList.toggle("active",i===index));};const start=()=>timer=setInterval(()=>show(index+1),5500);const stop=()=>clearInterval(timer);document.querySelector(".hero-arrow.prev")?.addEventListener("click",()=>{stop();show(index-1);start()});document.querySelector(".hero-arrow.next")?.addEventListener("click",()=>{stop();show(index+1);start()});dots.forEach((x,i)=>x.addEventListener("click",()=>{stop();show(i);start()}));start();}
   // const row=(label,value)=>`<div class="detail-row"><span>${label}</span><strong>${value||"Not provided"}</strong></div>`;
   // const pharmacyBox=document.getElementById("pharmacyDisclosureData");
   // if(pharmacyBox && d.pharmacy){
     // pharmacyBox.innerHTML=row("Pharmacy Name",d.pharmacy.legalName)+row("Licence Holder",d.pharmacy.licenceHolder)+row("Licensed Premises",d.pharmacy.licensedAddress)+(d.pharmacy.licences||[]).map(x=>row(x.type,x.number)).join("");
   // }
   // const pharmacistBox=document.getElementById("pharmacistDisclosureData");
   // if(pharmacistBox && d.pharmacy?.pharmacist){
     // const ph=d.pharmacy.pharmacist;
     // pharmacistBox.innerHTML=`<div class="pharmacist"><img src="${ph.photo}" alt="Appointed registered pharmacist photograph" onerror="this.style.display='none'"><div><h3>${ph.name}</h3><p class="stock-meta">Registration No.: ${ph.registration}</p><p class="stock-meta">Qualification: ${ph.qualification}</p><p class="stock-meta">Registration status: ${ph.validity}</p></div></div>`;
   // }
   // const xrayBox=document.getElementById("xrayDisclosureData");
   // if(xrayBox && d.xray){xrayBox.innerHTML=row("Facility Name",d.xray.facility)+row("AERB Approval No.",d.xray.approval)+row("Equipment",d.xray.equipment)+row("Personnel",d.xray.operator);}
   // const pathologyBox=document.getElementById("pathologyDisclosureData");
   // if(pathologyBox && d.pathology){pathologyBox.innerHTML=row("Laboratory Name",d.pathology.labName)+row("Registration Details",d.pathology.registration)+row("Pathologist",d.pathology.pathologist)+row("Report Signatory",d.pathology.reportSignatory);}
   // const search=document.getElementById("stockSearch");search?.addEventListener("input",()=>{const q=search.value.toLowerCase();let visible=0;document.querySelectorAll("#stockRows tr").forEach(row=>{const yes=row.innerText.toLowerCase().includes(q);row.hidden=!yes;if(yes)visible++});const empty=document.getElementById("noStockResults");if(empty)empty.hidden=visible!==0;});
   // const form=document.getElementById("enquiryForm");form?.addEventListener("submit",e=>{e.preventDefault();const fd=new FormData(form);const msg=[`Website enquiry – ${d.brand}`,`Name: ${fd.get("name")}`,`Phone: ${fd.get("phone")}`,`Service: ${fd.get("service")}`,`Message: ${fd.get("message")}`].join("\n");const number=(d.whatsapp||"").replace(/\D/g,"");if(number.length<10){alert("Please configure the WhatsApp number in site-data.js.");return;}window.open(`https://wa.me/${number}?text=${encodeURIComponent(msg)}`,"_blank");});
 // });
// })();
(function(){
 const d=window.SITE_DATA||{};
 const current=(location.pathname.split("/").pop()||"index.html").toLowerCase();
 const links=[["Home","index.html"],["About","about.html"],["Services","services.html"],["Medicine Stock","products.html"],["Compliance","compliance.html"],["Contact","contact.html"]];
 const header=`<div class="top-strip"><div class="container"><span>${d.tagline||""}</span><span>${d.address||""} · ${d.phone||""}</span></div></div>
 <header><div class="container navbar"><a class="logo" href="index.html">✚ ${d.brand||"Healthcare"}<span> Centre</span></a><button class="menu-btn" id="menuBtn" aria-label="Open navigation" aria-expanded="false">☰</button><ul class="nav-links" id="navLinks">${links.map(([t,u])=>`<li><a href="${u}" class="${current===u?"active":""}">${t}</a></li>`).join("")}</ul></div></header>`;
 const licences=(d.pharmacy?.licences||[]).map(x=>`<div class="footer-detail"><strong>${x.type}:</strong> ${x.number}</div>`).join("");
 const gst=(d.gstRegistrations||[]).map((x,i)=>`<div class="footer-detail"><strong>GST Registration ${i+1}:</strong> ${x.gstin}<br>${x.business} · ${x.service}</div>`).join("");
 const certificates=(d.certificates||[]).map(x=>`<li><a href="${x.file}" target="_blank" rel="noopener">${x.label}</a></li>`).join("");
 const footer=`<footer class="site-footer"><div class="container"><div class="footer-grid">
 <div><h3>${d.brand||"Healthcare Centre"}</h3><p>${d.tagline||""}</p><p style="margin-top:10px">${d.address||""}</p><p>${d.phone||""}<br>${d.email||""}</p><p style="margin-top:10px"><a href="${d.mapUrl||"#"}" target="_blank" rel="noopener">View Sultanpur location ↗</a></p></div>
 <div><h4>Quick Links</h4><ul class="footer-links">${links.map(([t,u])=>`<li><a href="${u}">${t}</a></li>`).join("")}</ul></div>
 <div><h4>Licence & Registration Numbers</h4><div class="footer-detail"><strong>Licence Holder:</strong> ${d.pharmacy?.licenceHolder||""}</div>${licences}<div class="footer-detail"><strong>Registered Pharmacist:</strong> ${d.pharmacy?.pharmacist?.registration||""}</div><h4 style="margin-top:16px">GST Registration(s)</h4>${gst}</div>
 <div><h4>Certificates & Documents</h4><ul class="footer-links">${certificates}</ul><p style="margin-top:10px">Only current, genuine documents should be uploaded.</p></div>
 </div><div class="footer-bottom"><span>© <span id="currentYear"></span> ${d.brand||"Healthcare Centre"}. All rights reserved.</span><span>Public pharmacy disclosure · Sultanpur, Uttar Pradesh</span></div></div></footer>
 <a class="whatsapp-float" href="https://wa.me/${(d.whatsapp||"").replace(/\D/g,"")}" target="_blank" rel="noopener" aria-label="WhatsApp">✆</a>`;

 const STOCK_CACHE_KEY = "scc_medicine_stock_v1";
 const DEFAULT_PAGE_SIZE = 15;

 function escapeHtml(val){
   return String(val ?? "")
     .replace(/&/g, "&amp;")
     .replace(/</g, "&lt;")
     .replace(/>/g, "&gt;")
     .replace(/"/g, "&quot;");
 }

 function normalizeStockItems(rawList){
   if (!Array.isArray(rawList)) return [];
   return rawList.map((item, idx) => {
     const row = {
       sr: item.sr ?? idx + 1,
       name: item.name ?? "",
       generic: item.generic ?? "",
       manufacturer: item.manufacturer ?? "",
       availability: item.availability ?? "",
       mrp: item.mrp ?? ""
     };
     row._searchText = `${row.sr} ${row.name} ${row.generic} ${row.manufacturer} ${row.availability} ${row.mrp}`.toLowerCase();
     return row;
   });
 }

 function extractRowsFromDom(tbodies){
   for (const tbody of tbodies) {
     const trs = [...tbody.querySelectorAll("tr")].filter(tr => !tr.querySelector("td.empty-state"));
     if (!trs.length) continue;
     return trs.map((tr, idx) => {
       const tds = [...tr.children];
       return {
         sr: tds[0]?.textContent?.trim() || idx + 1,
         name: tds[1]?.textContent?.trim() || "",
         generic: tds[2]?.textContent?.trim() || "",
         manufacturer: tds[3]?.textContent?.trim() || "",
         availability: tds[4]?.textContent?.trim() || "",
         mrp: tds[5]?.textContent?.trim() || ""
       };
     });
   }
   return [];
 }

 // Future hook: replace body with fetch(`/api/medicine-stock?page=${page}&pageSize=${pageSize}&q=${encodeURIComponent(q)}`)
 async function loadMedicineStockSource(tbodies){
   if (Array.isArray(d.medicineStock) && d.medicineStock.length) {
     const items = normalizeStockItems(d.medicineStock);
     try { sessionStorage.setItem(STOCK_CACHE_KEY, JSON.stringify(items)); } catch (_) {}
     return { items, total: items.length, isServerPaged: false };
   }

   const domItems = extractRowsFromDom(tbodies);
   if (domItems.length) {
     const items = normalizeStockItems(domItems);
     try { sessionStorage.setItem(STOCK_CACHE_KEY, JSON.stringify(items)); } catch (_) {}
     return { items, total: items.length, isServerPaged: false };
   }

   try {
     const cached = JSON.parse(sessionStorage.getItem(STOCK_CACHE_KEY) || "[]");
     if (Array.isArray(cached) && cached.length) {
       const items = normalizeStockItems(cached);
       return { items, total: items.length, isServerPaged: false };
     }
   } catch (_) {}

   return { items: [], total: 0, isServerPaged: false };
 }

 function renderStockRowsHtml(items){
   if (!items.length) {
     return `<tr><td colspan="6" class="empty-state">No matching medicine stock found.</td></tr>`;
   }
   return items.map(item => `<tr>
     <td>${escapeHtml(item.sr)}</td>
     <td>${escapeHtml(item.name)}</td>
     <td>${escapeHtml(item.generic)}</td>
     <td>${escapeHtml(item.manufacturer)}</td>
     <td>${escapeHtml(item.availability)}</td>
     <td>${escapeHtml(item.mrp)}</td>
   </tr>`).join("");
 }

 function initStockTables(){
   const tbodies = [...document.querySelectorAll("#stockRows")];
   if (!tbodies.length) return;

   const searchInputs = [...document.querySelectorAll("#stockSearch")];
   const pagers = tbodies.map(tbody => {
     const wrap = tbody.closest(".table-wrap") || tbody.parentElement;
     let pager = wrap?.parentElement?.querySelector(".stock-pagination[data-for-stock]");
     if (!pager && wrap) {
       pager = document.createElement("div");
       pager.className = "stock-pagination";
       pager.setAttribute("data-for-stock", "1");
       pager.style.cssText = "display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-top:12px;";
       wrap.insertAdjacentElement("afterend", pager);
     }
     return pager;
   });

   const state = {
     allItems: [],
     query: "",
     page: 1,
     pageSize: Number(d.stockPageSize) || DEFAULT_PAGE_SIZE,
     isServerPaged: false,
     serverTotal: 0,
     serverSlice: []
   };

   function buildPageButtons(totalPages){
     const buttons = [];
     const windowSize = 5;
     let start = Math.max(1, state.page - Math.floor(windowSize / 2));
     let end = Math.min(totalPages, start + windowSize - 1);
     if (end - start + 1 < windowSize) start = Math.max(1, end - windowSize + 1);

     for (let p = start; p <= end; p++) {
       buttons.push(`<button type="button" class="page-btn ${p === state.page ? "active" : ""}" data-page="${p}" ${p === state.page ? 'aria-current="page"' : ""}>${p}</button>`);
     }
     return buttons.join("");
   }

   function render(){
     const q = state.query.trim().toLowerCase();
     let slice = [];
     let total = 0;

     if (state.isServerPaged) {
       slice = state.serverSlice;
       total = state.serverTotal;
     } else {
       const filtered = q
         ? state.allItems.filter(item => item._searchText.includes(q))
         : state.allItems;
       total = filtered.length;
       const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
       if (state.page > totalPages) state.page = totalPages;
       const start = (state.page - 1) * state.pageSize;
       slice = filtered.slice(start, start + state.pageSize);
     }

     const rowsHtml = renderStockRowsHtml(slice);
     tbodies.forEach(tbody => { tbody.innerHTML = rowsHtml; });

     const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
     const from = total ? (state.page - 1) * state.pageSize + 1 : 0;
     const to = total ? Math.min(total, from + slice.length - 1) : 0;

     pagers.forEach(pager => {
       if (!pager) return;
       if (!total) {
         pager.innerHTML = "";
         return;
       }
       pager.innerHTML = `
         <span class="stock-meta">Showing ${from}–${to} of ${total} items (Page ${state.page} of ${totalPages})</span>
         <div class="page-controls" style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
           <button type="button" class="page-btn" data-page="${state.page - 1}" ${state.page <= 1 ? "disabled" : ""}>Prev</button>
           ${buildPageButtons(totalPages)}
           <button type="button" class="page-btn" data-page="${state.page + 1}" ${state.page >= totalPages ? "disabled" : ""}>Next</button>
         </div>
       `;

       pager.querySelectorAll("button[data-page]").forEach(btn => {
         btn.addEventListener("click", () => {
           const nextPage = Number(btn.getAttribute("data-page"));
           if (!Number.isNaN(nextPage) && nextPage >= 1 && nextPage <= totalPages) {
             state.page = nextPage;
             render();
           }
         });
       });
     });
   }

   let debounceTimer;
   searchInputs.forEach(input => {
     input.addEventListener("input", () => {
       const val = input.value || "";
       searchInputs.forEach(other => { if (other !== input) other.value = val; });
       clearTimeout(debounceTimer);
       debounceTimer = setTimeout(() => {
         state.query = val;
         state.page = 1;
         render();
       }, 150);
     });
   });

   loadMedicineStockSource(tbodies).then(source => {
     state.allItems = source.items;
     state.isServerPaged = Boolean(source.isServerPaged);
     state.serverTotal = source.total || 0;
     state.serverSlice = source.items;
     render();
   });
 }

 document.addEventListener("DOMContentLoaded",()=>{
   document.getElementById("siteHeader")?.insertAdjacentHTML("afterbegin",header);
   document.getElementById("siteFooter")?.insertAdjacentHTML("afterbegin",footer);
   const y=document.getElementById("currentYear");if(y)y.textContent=new Date().getFullYear();
   const menu=document.getElementById("menuBtn"),nav=document.getElementById("navLinks");
   menu?.addEventListener("click",()=>{const open=nav.classList.toggle("show");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰";});
   document.querySelectorAll(".hero-slide").forEach((slide,i)=>{slide.setAttribute("aria-hidden",i===0?"false":"true");});
   const slides=[...document.querySelectorAll(".hero-slide")],dots=[...document.querySelectorAll(".hero-dot")];
   if(slides.length>1){let index=0,timer;const show=n=>{index=(n+slides.length)%slides.length;slides.forEach((s,i)=>{s.classList.toggle("active",i===index);s.setAttribute("aria-hidden",i===index?"false":"true")});dots.forEach((x,i)=>x.classList.toggle("active",i===index));};const start=()=>timer=setInterval(()=>show(index+1),5500);const stop=()=>clearInterval(timer);document.querySelector(".hero-arrow.prev")?.addEventListener("click",()=>{stop();show(index-1);start()});document.querySelector(".hero-arrow.next")?.addEventListener("click",()=>{stop();show(index+1);start()});dots.forEach((x,i)=>x.addEventListener("click",()=>{stop();show(i);start()}));start();}
   const row=(label,value)=>`<div class="detail-row"><span>${label}</span><strong>${value||"Not provided"}</strong></div>`;
   const pharmacyBox=document.getElementById("pharmacyDisclosureData");
   if(pharmacyBox && d.pharmacy){
     pharmacyBox.innerHTML=row("Pharmacy Name",d.pharmacy.legalName)+row("Licence Holder",d.pharmacy.licenceHolder)+row("Licensed Premises",d.pharmacy.licensedAddress)+(d.pharmacy.licences||[]).map(x=>row(x.type,x.number)).join("");
   }
   const pharmacistBox=document.getElementById("pharmacistDisclosureData");
   if(pharmacistBox && d.pharmacy?.pharmacist){
     const ph=d.pharmacy.pharmacist;
     pharmacistBox.innerHTML=`<div class="pharmacist"><img src="${ph.photo}" alt="Appointed registered pharmacist photograph" onerror="this.style.display='none'"><div><h3>${ph.name}</h3><p class="stock-meta">Registration No.: ${ph.registration}</p><p class="stock-meta">Qualification: ${ph.qualification}</p><p class="stock-meta">Registration status: ${ph.validity}</p></div></div>`;
   }
   const xrayBox=document.getElementById("xrayDisclosureData");
   if(xrayBox && d.xray){xrayBox.innerHTML=row("Facility Name",d.xray.facility)+row("AERB Approval No.",d.xray.approval)+row("Equipment",d.xray.equipment)+row("Personnel",d.xray.operator);}
   const pathologyBox=document.getElementById("pathologyDisclosureData");
   if(pathologyBox && d.pathology){pathologyBox.innerHTML=row("Laboratory Name",d.pathology.labName)+row("Registration Details",d.pathology.registration)+row("Pathologist",d.pathology.pathologist)+row("Report Signatory",d.pathology.reportSignatory);}

   initStockTables();

   const form=document.getElementById("enquiryForm");form?.addEventListener("submit",e=>{e.preventDefault();const fd=new FormData(form);const msg=[`Website enquiry – ${d.brand}`,`Name: ${fd.get("name")}`,`Phone: ${fd.get("phone")}`,`Service: ${fd.get("service")}`,`Message: ${fd.get("message")}`].join("\n");const number=(d.whatsapp||"").replace(/\D/g,"");if(number.length<10){alert("Please configure the WhatsApp number in site-data.js.");return;}window.open(`https://wa.me/${number}?text=${encodeURIComponent(msg)}`,"_blank");});
 });
})();