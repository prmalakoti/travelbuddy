const DEMO_EMAIL="demo@travelbuddy.com";
const DEMO_PASSWORD="password123";

const destinations=[
  ["Goa","☀️","1.2k trips"],
  ["Manali","🏔️","980 trips"],
  ["Lonavala","🌿","750 trips"]
];

function renderLogin(){
document.getElementById("app").innerHTML=`
<main class="screen login-screen">
  <div class="login-content">
    <div class="logo">🏔️</div>
    <h1>TravelBuddy</h1>
    <p class="tagline">Explore. Plan. Travel.</p>
    <div class="welcome">
      <h2>Welcome Back</h2>
      <p>Sign in to continue your journey</p>
    </div>
    <form id="loginForm">
      <input id="email" type="email" placeholder="Email" autocomplete="username" required>
      <div class="password-row">
        <input id="password" type="password" placeholder="Password" autocomplete="current-password" required>
        <button type="button" class="eye" onclick="togglePassword()">👁️</button>
      </div>
      <div id="error" class="error"></div>
      <button class="primary" type="submit">Login</button>
    </form>
    <p class="demo">Demo: demo@travelbuddy.com / password123</p>
  </div>
</main>`;

document.getElementById("loginForm").onsubmit=e=>{
 e.preventDefault();
 const email=document.getElementById("email").value.trim().toLowerCase();
 const password=document.getElementById("password").value;
 if(email===DEMO_EMAIL && password===DEMO_PASSWORD){
   localStorage.setItem("travelbuddy_logged_in","1");
   renderHome();
 }else{
   document.getElementById("error").textContent="Invalid email or password.";
 }
};
}

function togglePassword(){
 const p=document.getElementById("password");
 p.type=p.type==="password"?"text":"password";
}

function renderHome(){
document.getElementById("app").innerHTML=`
<main class="home">
  <header>
    <div>
      <h2>TravelBuddy</h2>
      <span>Explore. Plan. Travel.</span>
    </div>
    <span class="bell">🔔</span>
  </header>

  <section class="hero">
    <div class="wave">👋</div>
    <div><h3>Hi, Explorer!</h3><p>Ready for your next adventure?</p></div>
  </section>

  <div class="section-title"><h3>Popular Destinations</h3><span>See All ›</span></div>
  <div class="destinations">
    ${destinations.map(d=>`<article class="card"><div class="destination-image">${d[1]}</div><b>${d[0]}</b><small>📍 ${d[2]}</small></article>`).join("")}
  </div>

  <h3 class="section-heading">Quick Actions</h3>
  <div class="actions">
    <button>📍<span>Plan Trip</span></button>
    <button>🧳<span>My Trips</span></button>
    <button>❤️<span>Favorites</span></button>
    <button>⚙️<span>Settings</span></button>
  </div>

  <section class="dream">
    <div class="plane">✈️</div>
    <div><b>Dream. Plan. Travel.</b><p>Discover amazing places around the world.</p></div>
    <span>›</span>
  </section>

  <button class="logout" onclick="logout()">Logout</button>
</main>`;
}

function logout(){
 localStorage.removeItem("travelbuddy_logged_in");
 renderLogin();
}

if("serviceWorker" in navigator){
 window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js"));
}
if(localStorage.getItem("travelbuddy_logged_in")==="1") renderHome();
else renderLogin();
