import{A as n}from"./index-CnEfTqAW.js";function y(e){const o=e.items.map(t=>{const c=t.product.name,r=t.product.unit==="kg"?`${t.quantity} كجم`:`${t.quantity} حبة`,s=t.cutType?` (${t.cutType})`:"",d=t.notes?`
   ملاحظات: ${t.notes}`:"";return`• ${c} x ${r}${s}${d}`}).join(`
`),$=`
طلب جديد من النيل جورميه 🥩🍽️
---------------------------
رقم الطلب: ${e.orderId}
نوع الطلب: ${e.orderType==="delivery"?"توصيل للمنزل 🚚":"استلام من الفرع 🏪"}
رقم العميل: ${e.phone}
${e.address?`العنوان: ${e.address}`:""}
---------------------------
الأصناف:
${o}
---------------------------
المجموع الفرعي: ${e.subtotal.toFixed(2)} ${n.currency}
رسوم التوصيل: ${e.deliveryFee.toFixed(2)} ${n.currency}
الإجمالي: ${e.total.toFixed(2)} ${n.currency}
---------------------------
شكراً لاختياركم النيل جورميه!
`.trim();return encodeURIComponent($)}export{y as g};
