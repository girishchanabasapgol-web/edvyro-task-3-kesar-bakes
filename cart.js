// Pure cart and enquiry helpers for Kesar Bakes.
'use strict';
const MENU_ITEMS = (typeof MENU !== 'undefined' ? MENU : (typeof require !== 'undefined' ? require('./menu.json').items : []));
const STORAGE_KEY = 'kesar-bakes-cart-v1';
const MAX_QTY = 20;
function formatINR(amount) { return '₹' + Math.max(0, Math.round(Number(amount)||0)).toLocaleString('en-IN'); }
function addItem(cart,id,qty=1) {
 if(!Number.isInteger(qty)||qty<1) throw new RangeError('Quantity must be a positive integer.');
 const item=MENU_ITEMS.find(x=>x.id===id); if(!item||!item.orderable) return cart.map(x=>({...x}));
 const found=cart.find(x=>x.id===id);
 return found?cart.map(x=>x.id===id?{...x,qty:Math.min(MAX_QTY,x.qty+qty)}:{...x}):[...cart,{id,qty:Math.min(MAX_QTY,qty)}];
}
function setQuantity(cart,id,qty) {
 if(!Number.isInteger(qty)||qty<0) throw new RangeError('Quantity must be a non-negative integer.');
 if(!cart.some(x=>x.id===id)) return cart.map(x=>({...x}));
 return qty===0?removeItem(cart,id):cart.map(x=>x.id===id?{...x,qty:Math.min(MAX_QTY,qty)}:{...x});
}
function removeItem(cart,id){return cart.filter(x=>x.id!==id).map(x=>({...x}));}
function cartLines(cart,menu){return cart.flatMap(line=>{const item=menu.find(x=>x.id===line.id);return item&&item.orderable&&Number.isInteger(line.qty)&&line.qty>0?[{...line,item,lineTotal:item.price*line.qty}]:[];});}
function subtotal(cart,menu){return cartLines(cart,menu).reduce((s,x)=>s+x.lineTotal,0);}
function discountFor(total,code){return String(code||'').trim().toUpperCase()==='FIRSTBITE'?Math.round(total*.10):0;}
function freeDeliveryGap(payable){return Math.max(0,801-Math.round(Number(payable)||0));}
function saveCart(storage,cart){try{storage.setItem(STORAGE_KEY,JSON.stringify(cart));}catch(_){}}
function loadCart(storage){try{const raw=storage.getItem(STORAGE_KEY);if(!raw)return[];const v=JSON.parse(raw);if(!Array.isArray(v))return[];return v.filter(x=>x&&typeof x.id==='string'&&Number.isInteger(x.qty)&&x.qty>=1).map(x=>({id:x.id,qty:Math.min(MAX_QTY,x.qty)})).filter(x=>MENU_ITEMS.some(m=>m.id===x.id&&m.orderable));}catch(_){return[];}}
function addDays(date,n){const d=new Date(date+'T12:00:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10);}
function validateEnquiry(data,today,menu){
 const errors={},name=String(data.name||'').trim(),phone=String(data.phone||'').replace(/[\s()-]/g,'');
 const item=menu.find(x=>x.id===data.item),qty=Number(data.quantity);
 if(name.length<2)errors.name='Enter your full name (at least 2 characters).';
 if(!/^\+?[0-9]{10,13}$/.test(phone))errors.phone='Enter a valid phone number with 10–13 digits.';
 if(!item)errors.item='Choose an item from the menu.';
 if(!Number.isInteger(qty)||qty<1||qty>MAX_QTY)errors.quantity='Choose a quantity from 1 to 20.';
 if(!data.date||data.date<today)errors.date='Choose today or a future date.';
 if(item&&item.id==='custom-birthday-cake'&&data.date<addDays(today,1))errors.date="Custom cakes need 24 hours' notice.";
 if(!['pickup','delivery'].includes(data.method))errors.method='Choose pickup or delivery.';
 if(data.method==='delivery'&&String(data.address||'').trim().length<10)errors.address='Enter a complete delivery address (at least 10 characters).';
 return {ok:Object.keys(errors).length===0,errors};
}
const Cart={STORAGE_KEY,MAX_QTY,formatINR,addItem,setQuantity,removeItem,cartLines,subtotal,discountFor,freeDeliveryGap,saveCart,loadCart,validateEnquiry};
if(typeof module!=='undefined'&&module.exports)module.exports=Cart;
