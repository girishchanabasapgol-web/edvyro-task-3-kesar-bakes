// Interactive Kesar Bakes menu, cart and enquiry form.
'use strict';
const $=id=>document.getElementById(id);
const els={filters:document.querySelector('.filters'),menu:$('menu'),lines:$('cart-lines'),empty:$('cart-empty'),code:$('code'),subtotal:$('subtotal'),discount:$('discount'),payable:$('payable'),note:$('delivery-note'),live:$('cart-live'),form:$('enquiry-form')};
let cart=Cart.loadCart(window.localStorage),category='All';
function make(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function renderFilters(){
 els.filters.replaceChildren();
 ['All',...new Set(MENU.map(x=>x.category))].forEach(cat=>{const b=make('button','filter-button',cat);b.type='button';b.setAttribute('aria-pressed',String(category===cat));b.addEventListener('click',()=>{category=cat;renderFilters();renderMenu();});els.filters.append(b);});
}
function renderMenu(){
 els.menu.replaceChildren();
 const items=MENU.filter(x=>category==='All'||x.category===category);
 $('menu-status').textContent=`Showing ${items.length} ${items.length===1?'item':'items'}.`;
 items.forEach(item=>{
  const li=make('li','menu-card'),img=make('img');img.src=item.image;img.alt=item.alt;img.width=800;img.height=600;img.loading='lazy';
  const body=make('div','card-body');body.append(make('p','card-category',item.category),make('h3','',item.name),make('p','card-description',item.description));
  const price=make('p','price',item.priceNote||Cart.formatINR(item.price));body.append(price);
  const btn=make('button','add-button',item.orderable?'Add to cart':'Enquire');btn.type='button';
  btn.addEventListener('click',()=>{if(item.orderable){update(Cart.addItem(cart,item.id));els.live.textContent=`Added ${item.name} to your order.`;}else{ $('item').value=item.id;$('enquiry').scrollIntoView({behavior:'smooth'});$('date').focus();}});
  body.append(btn);li.append(img,body);els.menu.append(li);
 });
}
function renderCart(){
 els.lines.replaceChildren();
 const lines=Cart.cartLines(cart,MENU);
 els.empty.hidden=lines.length>0;
 lines.forEach(line=>{
  const li=make('li','cart-line'),info=make('div','line-info');info.append(make('strong','',line.item.name),make('span','',Cart.formatINR(line.lineTotal)));
  const controls=make('div','quantity-controls');
  const minus=make('button','quantity-button','−');minus.type='button';minus.setAttribute('aria-label',`Decrease ${line.item.name}`);minus.disabled=line.qty<=1;minus.addEventListener('click',()=>update(Cart.setQuantity(cart,line.id,line.qty-1)));
  const qty=make('span','quantity',String(line.qty));
  const plus=make('button','quantity-button','+');plus.type='button';plus.setAttribute('aria-label',`Increase ${line.item.name}`);plus.disabled=line.qty>=Cart.MAX_QTY;plus.addEventListener('click',()=>update(Cart.setQuantity(cart,line.id,line.qty+1)));
  const remove=make('button','remove-button','Remove');remove.type='button';remove.addEventListener('click',()=>update(Cart.removeItem(cart,line.id)));
  controls.append(minus,qty,plus,remove);li.append(info,controls);els.lines.append(li);
 });
 const sub=Cart.subtotal(cart,MENU),discount=Cart.discountFor(sub,els.code.value),pay=sub-discount,gap=Cart.freeDeliveryGap(pay);
 els.subtotal.textContent=Cart.formatINR(sub);els.discount.textContent='−'+Cart.formatINR(discount);els.payable.textContent=Cart.formatINR(pay);
 els.note.textContent=gap>0?`Add ${Cart.formatINR(gap)} more for free delivery (within 5 km).`:'Free delivery within 5 km.';
 Cart.saveCart(window.localStorage,cart);
}
function update(next){cart=next;renderCart();}
els.code.addEventListener('input',renderCart);
const select=$('item');MENU.forEach(item=>{const o=make('option','',item.name);o.value=item.id;select.append(o);});
$('method').addEventListener('change',()=>{$('address-field').hidden=$('method').value!=='delivery';});
const today=new Date();const todayISO=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);$('date').min=todayISO;
els.form.addEventListener('submit',event=>{
 event.preventDefault();document.querySelectorAll('.error').forEach(e=>e.textContent='');document.querySelectorAll('[aria-invalid="true"]').forEach(e=>e.removeAttribute('aria-invalid'));
 const data=Object.fromEntries(new FormData(els.form).entries()),result=Cart.validateEnquiry(data,todayISO,MENU);
 if(!result.ok){for(const [key,msg] of Object.entries(result.errors)){const field=$(key),err=$(key+'-error');if(field){field.setAttribute('aria-invalid','true');err.textContent=msg;}}
  const first=Object.keys(result.errors)[0];$(first).focus();$('form-message').textContent='Please correct the highlighted fields.';return;
 }
 $('form-message').textContent=`Thanks, ${data.name}! Your enquiry details are valid for ${data.item.replaceAll('-',' ')}. This demo does not send orders; please contact the bakery directly to place it.`;
});
renderFilters();renderMenu();renderCart();
