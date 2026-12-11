const $=id=>document.getElementById(id);
let contacted=false;
const track=e=>window.fbq&&fbq('track',e);
if(CONFIG.pixelId){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set','autoConfig',false,CONFIG.pixelId);fbq('init',CONFIG.pixelId);track('PageView')}
$('chat').href=waLink('Hello BUZZDOOR Team! Please share information about BUZZDOOR CRM.');
$('chat').onclick=()=>{if(!contacted){contacted=true;track('Contact')}};
