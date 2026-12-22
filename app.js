/* SAVIXO starter app. Configure your own Supabase project before enabling real accounts. */
const SUPABASE_URL = "https://wkqmmsknfqktdrtgwfza.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_-7jZuukfK9UGF4ag_j766w_1UjjBKEA";
const supabaseReady = window.supabase && SUPABASE_URL.includes(".supabase.co") && !SUPABASE_URL.includes("YOUR-PROJECT") && !SUPABASE_ANON_KEY.includes("YOUR_");
const sb = supabaseReady ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
const $ = (id) => document.getElementById(id);
let authMode = "signin";
let currentCategory = "All";
let saved = JSON.parse(localStorage.getItem("savixo-watchlist") || "[]");
let products = [
 {id:"p1",name:"Nova X Pro Smartphone",category:"Phones",price:24999,icon:"📱",note:"Illustrative price · not live"},
 {id:"p2",name:"AirLite Wireless Headphones",category:"Audio",price:2999,icon:"🎧",note:"Illustrative price · not live"},
 {id:"p3",name:"CreatorBook 14 Laptop",category:"Laptops",price:54990,icon:"💻",note:"Illustrative price · not live"},
 {id:"p4",name:"Pulse Smart Watch",category:"Accessories",price:3999,icon:"⌚",note:"Illustrative price · not live"},
 {id:"p5",name:"Nova Buds Lite",category:"Audio",price:1499,icon:"🎵",note:"Illustrative price · not live"},
 {id:"p6",name:"Everyday Phone 5G",category:"Phones",price:13999,icon:"📲",note:"Illustrative price · not live"},
 {id:"p7",name:"Slim Wireless Mouse",category:"Accessories",price:899,icon:"🖱️",note:"Illustrative price · not live"},
 {id:"p8",name:"CreatorBook Air",category:"Laptops",price:68990,icon:"🧑‍💻",note:"Illustrative price · not live"}
];
async function loadProductsFromDatabase(){
 if(!sb)return;
 try{
  const {data,error}=await sb.from("products").select("id,name,category").eq("is_active",true).order("name");
  if(error)throw error;
  if(data&&data.length){
   const demoCatalog=products;
   products=data.map(item=>{
    const demo=demoCatalog.find(p=>p.name===item.name);
    return {id:item.id,name:item.name,category:item.category,price:demo?demo.price:0,icon:demo?demo.icon:"🛍️",note:"Illustrative demo price · not live"};
   });
   renderProducts();
   renderWatchlist();
  }
 }catch(error){console.warn("SAVIXO database catalog load failed:",error.message)}
}
function money(n){return "₹"+n.toLocaleString("en-IN")}
function setMode(mode){authMode=mode; $("signin-tab").classList.toggle("active",mode==="signin");$("signup-tab").classList.toggle("active",mode==="signup");$("auth-title").textContent=mode==="signin"?"Welcome back.":"Create your account."; $("auth-subtitle").textContent=mode==="signin"?"Sign in to continue to your personal shopping space.":"Join SAVIXO to save products and explore deals."; $("auth-submit").innerHTML=mode==="signin"?'Sign in <span>→</span>':'Create account <span>→</span>'; $("legal-consent").classList.toggle("hidden",mode!=="signup");$("forgot-button").classList.toggle("hidden",mode!=="signin");$("auth-password").autocomplete=mode==="signin"?"current-password":"new-password";$("auth-message").textContent=""}
function showApp(user){$("auth-screen").classList.add("hidden");$("app-shell").classList.remove("hidden");$("user-email").textContent=user.email||"Signed in";renderProducts();renderWatchlist()}
function showAuth(){$("app-shell").classList.add("hidden");$("auth-screen").classList.remove("hidden")}
function renderProducts(){const query=$("product-search").value.trim().toLowerCase();const list=products.filter(p=>(currentCategory==="All"||p.category===currentCategory)&&(!query||p.name.toLowerCase().includes(query)||p.category.toLowerCase().includes(query)));$("product-grid").innerHTML=list.map(p=>'<article class="product-card"><div class="product-visual" aria-hidden="true">'+p.icon+'</div><div class="product-category">'+p.category.toUpperCase()+'</div><h3>'+p.name+'</h3><div class="product-price">'+money(p.price)+'</div><div class="product-note">'+p.note+'</div><div class="product-actions"><button class="primary" data-save="'+p.id+'">'+(saved.includes(p.id)?"Saved ✓":"♡ Save")+'</button><button class="save-button" type="button" disabled title="Live retailer comparison is not connected yet">Compare soon</button></div></article>').join("");$("empty-state").classList.toggle("hidden",list.length!==0);document.querySelectorAll("[data-save]").forEach(b=>b.addEventListener("click",()=>toggleSave(b.dataset.save)))}
function toggleSave(id){saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];localStorage.setItem("savixo-watchlist",JSON.stringify(saved));renderProducts();renderWatchlist()}
function renderWatchlist(){const items=products.filter(p=>saved.includes(p.id));$("watchlist-items").innerHTML=items.length?items.map(p=>'<div class="watchlist-entry"><span>'+p.icon+'</span><span>'+p.name+' · '+money(p.price)+'</span><button data-remove="'+p.id+'" aria-label="Remove '+p.name+'">Remove</button></div>').join():'<p class="muted">Your watchlist is empty. Save a product to see it here.</p>';document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>toggleSave(b.dataset.remove)))}
async function refreshSession(){if(!sb){showAuth();$("auth-message").textContent="Authentication setup is incomplete. Add your Supabase project URL and anon key in app.js, then configure email authentication.";return}const {data:{session},error}=await sb.auth.getSession();if(error){showAuth();return}if(session)showApp(session.user);else showAuth()}
$("signin-tab").addEventListener("click",()=>setMode("signin"));$("signup-tab").addEventListener("click",()=>setMode("signup"));
$("google-signin").addEventListener("click",async()=>{const button=$("google-signin");const message=$("auth-message");if(!sb){message.textContent="Supabase is not configured yet.";return}button.disabled=true;message.textContent="Connecting to Google...";try{const {error}=await sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+location.pathname}});if(error)throw error}catch(err){message.textContent=err.message||"Google sign-in could not start.";button.disabled=false}});
$("auth-form").addEventListener("submit",async e=>{e.preventDefault();const email=$("auth-email").value.trim();const password=$("auth-password").value;const message=$("auth-message");message.textContent="";if(authMode==="signup"&&!$("accept-legal").checked){message.textContent="Please accept the Terms and acknowledge the Privacy Policy to create an account.";return}if(!sb){message.textContent="Set up Supabase first. See README.md for the step-by-step instructions.";return}const button=$("auth-submit");button.disabled=true;try{if(authMode==="signup"){const {data,error}=await sb.auth.signUp({email,password,options:{emailRedirectTo:location.origin+location.pathname}});if(error)throw error;message.textContent=data.session?"Account created. Welcome to SAVIXO!":"Account created. Check your email to verify your address, then sign in.";if(data.session)showApp(data.user)}else{const {data,error}=await sb.auth.signInWithPassword({email,password});if(error)throw error;showApp(data.user)}}catch(err){message.textContent=err.message||"Authentication failed. Please try again."}finally{button.disabled=false}});
$("forgot-button").addEventListener("click",async()=>{if(!sb){$("auth-message").textContent="Configure Supabase first.";return}const email=$("auth-email").value.trim();if(!email){$("auth-message").textContent="Enter your email address first.";return}const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});$("auth-message").textContent=error?error.message:"If the account exists, a password reset email has been sent."});
$("signout-button").addEventListener("click",async()=>{if(sb)await sb.auth.signOut();showAuth();setMode("signin")});
$("search-button").addEventListener("click",renderProducts);$("product-search").addEventListener("input",renderProducts);
$("categories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;currentCategory=b.dataset.category;document.querySelectorAll(".category").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
document.querySelectorAll("[data-year]").forEach(x=>x.textContent=new Date().getFullYear());
if(sb)sb.auth.onAuthStateChange((_event,session)=>{if(session)showApp(session.user);else showAuth()});
loadProductsFromDatabase();
refreshSession();