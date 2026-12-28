export type OrderEmailLine={name:string;category:string;quantity:number;unitAmount:number;options?:Record<string,unknown>};
export type OrderDeliveryDetails={receiverName?:string;sender?:string;senderWhatsappNumber?:string;receiverWhatsappNumber?:string;whatsappNumber?:string;country?:string;address?:string;apartment?:string;city?:string;state?:string;zipCode?:string;note?:string};
const money=(amount:number,currency='NGN')=>new Intl.NumberFormat('en-NG',{style:'currency',currency,minimumFractionDigits:0}).format(amount);
const escapeHtml=(value:unknown)=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]!));
function optionsText(options:Record<string,unknown>={}){const values:string[]=[];if(options.tmobileRefillUsd)values.push(`T-Mobile refill: $${String(options.tmobileRefillUsd)} USD`);if(options.mobileNumber)values.push(`Mobile number: ${String(options.mobileNumber)}`);if(options.firstName)values.push(`First name: ${String(options.firstName)}`);if(options.lastName)values.push(`Last name: ${String(options.lastName)}`);if(options.imei)values.push(`IMEI: ${String(options.imei)}`);if(options.eid)values.push(`EID: ${String(options.eid)}`);if(options.zipCode)values.push(`ZIP code: ${String(options.zipCode)}`);if(options.email)values.push(`Email: ${String(options.email)}`);if(options.clothingSize)values.push(`Clothing size: ${String(options.clothingSize)}`);if(options.shoeSize)values.push(`Shoe size: ${String(options.shoeSize)}`);if(options.ringSize)values.push(`Ring size: ${String(options.ringSize)}`);if(options.customizationText)values.push(`Custom text: ${String(options.customizationText)}`);if(options.customizationImagePath)values.push('Custom image uploaded');return values;}
function emailHtml(title:string,intro:string,orderId:string,items:OrderEmailLine[],total:number,currency:string,d?:OrderDeliveryDetails|null){
 const esc=escapeHtml;
 const delivery=[
 ['Recipient',d?.receiverName],['Sender',d?.sender],['Sender WhatsApp',d?.senderWhatsappNumber],
 ['Recipient WhatsApp',d?.receiverWhatsappNumber||d?.whatsappNumber],
 ['Address',[d?.address,d?.apartment,d?.city,d?.state,d?.zipCode,d?.country].filter(Boolean).join(', ')],['Gift note',d?.note]
 ].filter(([,value])=>value);
 const caption='font:700 11px/18px Arial,sans-serif;letter-spacing:1.6px;text-transform:uppercase;color:#57654e';
 const line='padding:17px 0;border-top:1px solid #e4e5dd;vertical-align:top;word-break:break-word;overflow-wrap:anywhere';
 const rows=items.map(item=>{
  const details=[item.category,...optionsText(item.options)].filter(Boolean).map(esc).join('<br>');
  return `<tr><td style="${line};padding-right:10px"><strong>${esc(item.name)}</strong>
  <div style="font-size:13px;line-height:20px;color:#566155">${details}</div>
  <div style="font-size:13px;margin-top:5px">${esc(item.quantity)} × ${esc(money(item.unitAmount,currency))}</div></td>
  <td align="right" style="${line};font-weight:bold">${esc(money(item.unitAmount*item.quantity,currency))}</td></tr>`;
 }).join('');
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${esc(title)}</title><style>@media only screen and (max-width:480px){.pad{padding:22px 16px!important}.outer{padding:8px!important}.headline{font-size:27px!important;line-height:33px!important}}</style></head>
 <body style="margin:0;background:#f4f2ec;color:#1c211d;font:15px/23px Arial,sans-serif">
 <div style="display:none;max-height:0;overflow:hidden;mso-hide:all">Payment received · ${esc(money(total,currency))} · Order ${esc(orderId.slice(0,8).toUpperCase())}</div>
 <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#f4f2ec"><tr><td align="center" class="outer" style="padding:32px 12px">
 <!--[if mso]><table role="presentation" width="600"><tr><td><![endif]-->
 <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#ffffff" style="max-width:600px;text-align:left;table-layout:fixed;font:15px/23px Arial,sans-serif;color:#1c211d">
 <tr><td bgcolor="#1c211d" class="pad" style="padding:24px 36px;border-bottom:4px solid #c96e4c;color:#fff;font:30px Georgia,serif">Steph<span style="color:#f2bf9f">Gifts</span></td></tr>
 <tr><td class="pad" style="padding:32px 36px;overflow-wrap:anywhere">
 <div style="${caption}">Payment received</div><h1 class="headline" style="margin:10px 0 12px;font:normal 34px/40px Georgia,serif">${esc(title)}</h1>
 <p style="margin:0 0 16px;color:#475246;word-break:break-word">${esc(intro)}</p>
 <p style="font-size:13px;line-height:19px;margin:0 0 26px;color:#566155;word-break:break-all">Order reference &nbsp;${esc(orderId)}</p>
 <table width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed;font:15px/22px Arial,sans-serif;color:#1c211d">
 <tr><th scope="col" align="left" width="60%" style="${caption};padding-bottom:9px">Order details</th><th scope="col" align="right" style="${caption};padding-bottom:9px">Amount</th></tr>
 ${rows}<tr bgcolor="#edf0e9"><td style="padding:16px 8px;font-weight:bold">Total paid</td><td align="right" style="padding:16px 8px 16px 0;font-weight:bold;overflow-wrap:anywhere">${esc(money(total,currency))}</td></tr></table>
 ${delivery.length?`<h2 style="font:24px Georgia,serif;margin:30px 0 14px">Gift delivery</h2>${delivery.map(([label,value])=>`<p style="margin:9px 0;word-break:break-word"><strong>${label}</strong><br>${esc(value).replace(/\\r?\\n/g,'<br>')}</p>`).join('')}`:''}
 </td></tr><tr><td bgcolor="#f9f8f4" class="pad" style="padding:20px 36px;color:#505a4f;font:13px/20px Arial,sans-serif;border-top:1px solid #e4e5dd">StephGifts &nbsp;·&nbsp; Keep this receipt for your records.</td></tr></table>
 <!--[if mso]></td></tr></table><![endif]--></td></tr></table></body></html>`;
}
export function buildOrderEmails(input:{orderId:string;customerEmail:string;merchantEmail:string;items:OrderEmailLine[];total:number;currency:string;delivery?:OrderDeliveryDetails|null}){
 const subjectRef=input.orderId.slice(0,8).toUpperCase();
 return [
  {kind:'customer_confirmation' as const,recipient:input.customerEmail,subject:`Order confirmed · ${subjectRef}`,html:emailHtml('Your order is confirmed',`Thank you for choosing StephGifts. We’ve received your payment and listed your order details below.`,input.orderId,input.items,input.total,input.currency,input.delivery),text:`Your StephGifts order is confirmed.\nOrder reference: ${input.orderId}\n${input.items.map(item=>`${item.name} × ${item.quantity} — ${money(item.unitAmount*item.quantity,input.currency)}${optionsText(item.options).length?`\n${optionsText(item.options).join('\n')}`:''}`).join('\n')}\nTotal paid: ${money(input.total,input.currency)}${input.delivery?`\nDelivery: ${input.delivery.receiverName}, ${input.delivery.address}${input.delivery.apartment?`, ${input.delivery.apartment}`:''}, ${input.delivery.city}, ${input.delivery.state} ${input.delivery.zipCode}, ${input.delivery.country}${input.delivery.senderWhatsappNumber?`\nYour WhatsApp: ${input.delivery.senderWhatsappNumber}`:''}${(input.delivery.receiverWhatsappNumber||input.delivery.whatsappNumber)?`\nReceiver’s number: ${input.delivery.receiverWhatsappNumber||input.delivery.whatsappNumber}`:''}`:''}`},
  {kind:'merchant_summary' as const,recipient:input.merchantEmail,subject:`Paid order received · ${subjectRef}`,html:emailHtml('New paid order',`Review the details below before fulfillment. Customer email: ${input.customerEmail}.`,input.orderId,input.items,input.total,input.currency,input.delivery),text:`Paid order ${input.orderId}\nRegistered customer email: ${input.customerEmail}\n${input.items.map(item=>`${item.name} × ${item.quantity} — ${money(item.unitAmount*item.quantity,input.currency)}${optionsText(item.options).length?`\n${optionsText(item.options).join('\n')}`:''}`).join('\n')}\nTotal: ${money(input.total,input.currency)}${input.delivery?`\n\nGift delivery\nReceiver: ${input.delivery.receiverName}\nSender: ${input.delivery.sender}${input.delivery.senderWhatsappNumber?`\nYour WhatsApp: ${input.delivery.senderWhatsappNumber}`:''}${(input.delivery.receiverWhatsappNumber||input.delivery.whatsappNumber)?`\nReceiver’s number: ${input.delivery.receiverWhatsappNumber||input.delivery.whatsappNumber}`:''}\nAddress: ${input.delivery.address}${input.delivery.apartment?`, ${input.delivery.apartment}`:''}, ${input.delivery.city}, ${input.delivery.state} ${input.delivery.zipCode}, ${input.delivery.country}${input.delivery.note?`\nNote: ${input.delivery.note}`:''}`:''}`},
 ];
}

// Set ORDER_EMAIL_PROVIDER=zoho only after adding all ZOHO_* secrets on the server.
// Authorize ZohoMail.messages.CREATE for the sending mailbox.
let access:{token:string;until:number}|undefined;
let refreshing:Promise<string>|undefined;

async function zohoSend(to:string,subject:string,html:string){
 const env=process.env;
 const region=env.ZOHO_REGION||'com';
 if(!['com','eu','in','com.au','jp','ca','sa'].includes(region))throw new Error('Unsupported Zoho region.');
 const from=env.ZOHO_FROM_EMAIL?.trim(),account=env.ZOHO_ACCOUNT_ID;
 const client_id=env.ZOHO_CLIENT_ID,client_secret=env.ZOHO_CLIENT_SECRET,refresh_token=env.ZOHO_REFRESH_TOKEN;
 if(!account||!/^\d+$/.test(account)||!client_id||!client_secret||!refresh_token||!from)throw new Error('Missing Zoho Mail server settings.');
 if(![from,to].every(v=>/^[^\s@,;<>]+@[^\s@,;<>]+$/.test(v))||/[\r\n]/.test(subject))throw new Error('Invalid mail address or subject.');
 const accounts=region==='ca'?'accounts.zohocloud.ca':'accounts.zoho.'+region;
 const mail=region==='ca'?'mail.zohocloud.ca':'mail.zoho.'+region;
 if(!access||access.until<=Date.now()){
  const body=new URLSearchParams({client_id,client_secret,refresh_token,grant_type:'refresh_token'});
  refreshing??=fetch('https://'+accounts+'/oauth/v2/token',{method:'POST',body,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(7000)})
   .then(async res=>{
    const data=await res.json();
    if(!res.ok||typeof data?.access_token!=='string'||!data.access_token)throw new Error('Zoho authorization failed. Check region and credentials.');
    const token:string=data.access_token;
    access={token,until:Date.now()+Math.max(0,Math.min(3600,Number(data.expires_in)||3600)-120)*1000};
    return token;
   }).finally(()=>{refreshing=undefined});
 }
 const token=refreshing?await refreshing:access?.token;
 if(!token)throw new Error('Zoho token unavailable.');
 const res=await fetch('https://'+mail+'/api/accounts/'+account+'/messages',{
  method:'POST',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000),
  headers:{Authorization:'Zoho-oauthtoken '+token,'Content-Type':'application/json'},
  body:JSON.stringify({fromAddress:from,toAddress:to,subject,content:html,mailFormat:'html',encoding:'UTF-8'})
 });
 if(res.status===401)access=undefined;
 if(!res.ok)throw new Error('Zoho Mail returned HTTP '+res.status);
 const result=await res.json();
 if(Number(result?.status?.code)!==200||!result.data||result.data.errorCode)throw new Error('Zoho Mail did not confirm acceptance.');
 return result.data.messageId?String(result.data.messageId):null;
}

export async function sendTransactionalEmail(input:{kind:'merchant_summary'|'customer_confirmation';to:string;subject:string;html:string;text:string}){
 const provider=process.env.ORDER_EMAIL_PROVIDER?.trim().toLowerCase()||'emailjs';
 if(provider==='zoho')return zohoSend(input.to,input.subject,input.html);
 if(provider!=='emailjs')throw new Error('Unsupported order email provider.');
 const serviceId=process.env.EMAILJS_SERVICE_ID;const templateId=input.kind==='merchant_summary'?process.env.EMAILJS_MERCHANT_TEMPLATE_ID:process.env.EMAILJS_CUSTOMER_TEMPLATE_ID;const publicKey=process.env.EMAILJS_PUBLIC_KEY;const privateKey=process.env.EMAILJS_PRIVATE_KEY;
 if(!serviceId||!templateId||!publicKey||!privateKey)throw new Error(`Order email is not configured. Set EMAILJS_SERVICE_ID, EMAILJS_${input.kind==='merchant_summary'?'MERCHANT':'CUSTOMER'}_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, and EMAILJS_PRIVATE_KEY.`);
 const response=await fetch('https://api.emailjs.com/api/v1.0/email/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({service_id:serviceId,template_id:templateId,user_id:publicKey,accessToken:privateKey,template_params:{to_email:input.to,subject:input.subject,html_content:input.html,text_content:input.text}})});
 const result=await response.text();if(!response.ok)throw new Error(result||`EmailJS returned ${response.status}.`);return null;
}
