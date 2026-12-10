// Change settings here only.
const CONFIG = {
  whatsapp: "919711701981", // country code + number
  sheetUrl: "https://script.google.com/macros/s/AKfycby2Cc30pFSgSBj-jezY3xYjfu13SPlS_NFL_rKIFpbGwK6nJM1sI4aPQ_MQVJmyRqSY/exec", // Google Apps Script web app URL
  supabaseUrl: "",          // only if you use Supabase
  supabaseKey: "",          // publishable key only, never the secret key
  pixelId: ""               // Meta Pixel ID
};
const waLink = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
