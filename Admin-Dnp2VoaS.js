import{c as t,r as i,j as e,e as l}from"./index-CnEfTqAW.js";import{u as y,P as v}from"./useProducts-B_Zk1ddZ.js";import{T as N}from"./trash-2-DKDVJsCM.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=t("Pen",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=t("PowerOff",[["path",{d:"M18.36 6.64A9 9 0 0 1 20.77 15",key:"dxknvb"}],["path",{d:"M6.16 6.16a9 9 0 1 0 12.68 12.68",key:"1x7qb5"}],["path",{d:"M12 2v4",key:"3427ic"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z=t("Power",[["path",{d:"M12 2v10",key:"mnfbl"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04",key:"obofu9"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P=t("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=t("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=t("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function T(){const{products:x,loading:m,toggleAvailability:u,updateProduct:g}=y(),[n,h]=i.useState(""),[o,c]=i.useState(null),[r,d]=i.useState({}),b=x.filter(s=>s.name.includes(n)||s.categoryName.includes(n));async function f(s,a){await u(s,!a)?l.success(a?"تم إخفاء الصنف":"تم تفعيل الصنف"):l.error("حدث خطأ أثناء التحديث")}function p(s){c(s.id),d({name:s.name,price:s.price,image:s.image})}async function j(s){await g(s,r)?(l.success("تم حفظ التعديلات"),c(null)):l.error("حدث خطأ أثناء الحفظ")}return m?e.jsx("div",{className:"p-8 text-center",children:"جاري التحميل..."}):e.jsxs("div",{className:"p-4 pb-24 space-y-6 max-w-4xl mx-auto",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h1",{className:"text-2xl font-extrabold text-foreground",children:"🛠️ لوحة التحكم"}),e.jsx("button",{className:"bg-wine text-white p-2 rounded-xl shadow-lg",children:e.jsx(v,{className:"size-6"})})]}),e.jsxs("div",{className:"relative",children:[e.jsx(M,{className:"absolute right-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground"}),e.jsx("input",{type:"text",placeholder:"ابحث عن صنف...",value:n,onChange:s=>h(s.target.value),className:"w-full bg-card border border-border/50 rounded-2xl py-3 pr-12 pl-4 text-sm focus:outline-none focus:ring-2 focus:ring-wine/20"})]}),e.jsx("div",{className:"space-y-3",children:b.map(s=>e.jsxs("div",{className:`bg-card rounded-2xl p-4 border transition-all ${s.isAvailable?"border-border/50":"border-red-200 opacity-75"}`,children:[e.jsxs("div",{className:"flex gap-4",children:[e.jsx("img",{src:s.image,alt:s.name,className:"size-16 rounded-xl object-cover"}),e.jsx("div",{className:"flex-1 space-y-1",children:o===s.id?e.jsxs("div",{className:"space-y-2",children:[e.jsx("input",{type:"text",value:r.name,onChange:a=>d({...r,name:a.target.value}),className:"w-full bg-secondary rounded-lg px-2 py-1 text-sm font-bold"}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"number",value:r.price,onChange:a=>d({...r,price:Number(a.target.value)}),className:"w-24 bg-secondary rounded-lg px-2 py-1 text-sm"}),e.jsx("span",{className:"text-xs text-muted-foreground",children:"د.إ"})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h3",{className:"font-bold text-foreground",children:s.name}),e.jsx("span",{className:`text-[10px] px-2 py-0.5 rounded-full font-bold ${s.isAvailable?"bg-green-100 text-green-700":"bg-red-100 text-red-700"}`,children:s.isAvailable?"متوفر":"غير متوفر"})]}),e.jsxs("p",{className:"text-xs text-muted-foreground",children:[s.categoryName," • ",s.price," ",s.unit]})]})})]}),e.jsxs("div",{className:"mt-4 pt-4 border-t border-border/50 flex items-center justify-between",children:[e.jsx("div",{className:"flex items-center gap-2",children:o===s.id?e.jsxs(e.Fragment,{children:[e.jsxs("button",{onClick:()=>j(s.id),className:"flex items-center gap-1.5 bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold",children:[e.jsx(P,{className:"size-3.5"})," حفظ"]}),e.jsxs("button",{onClick:()=>c(null),className:"flex items-center gap-1.5 bg-secondary text-foreground px-3 py-1.5 rounded-lg text-xs font-bold",children:[e.jsx(A,{className:"size-3.5"})," إلغاء"]})]}):e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:()=>p(s),className:"p-2 hover:bg-secondary rounded-lg transition-colors text-blue-600",children:e.jsx(k,{className:"size-4"})}),e.jsx("button",{onClick:()=>f(s.id,s.isAvailable),className:`p-2 rounded-lg transition-colors ${s.isAvailable?"text-red-500 hover:bg-red-50":"text-green-600 hover:bg-green-50"}`,children:s.isAvailable?e.jsx(w,{className:"size-4"}):e.jsx(z,{className:"size-4"})})]})}),e.jsx("button",{className:"p-2 hover:bg-red-50 rounded-lg transition-colors text-red-400",children:e.jsx(N,{className:"size-4"})})]})]},s.id))})]})}export{T as default};
