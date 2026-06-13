@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');

:root{
    --yellow:#F4B400;
    --yellow-light:#FFD95A;
    --blue:#143D6B;
    --blue-dark:#0C2847;
    --paper:#FFF9ED;
    --paper-dark:#F5EEDC;
    --card:#FFFFFF;
    --text:#1E293B;
    --text-light:#475569;
    --shadow:0 10px 30px rgba(0,0,0,.08);
    --shadow-hover:0 20px 40px rgba(0,0,0,.12);
    --radius:24px;
    --transition:.3s ease;
}

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}

html{
    scroll-behavior:smooth;
}

body{
    font-family:'Outfit',sans-serif;
    background:var(--paper);
    color:var(--text);
    line-height:1.8;
    overflow-x:hidden;
}

img{
    max-width:100%;
    display:block;
}

.container{
    width:min(1200px,92%);
    margin:auto;
}

section{
    padding:120px 0;
}

h1,h2,h3,h4{
    color:var(--blue-dark);
    line-height:1.1;
}

h1{
    font-size:clamp(3.5rem,8vw,7rem);
    font-weight:900;
}

h2{
    font-size:clamp(2.4rem,5vw,4rem);
    text-align:center;
    margin-bottom:70px;
    font-weight:800;
    position:relative;
}

h2::after{
    content:"";
    width:100px;
    height:8px;
    background:var(--yellow);
    border-radius:999px;
    display:block;
    margin:18px auto 0;
}

p{
    color:var(--text-light);
    font-size:1.05rem;
}

header{
    min-height:100vh;
    display:flex;
    align-items:center;
    background:
    radial-gradient(circle at top right, rgba(244,180,0,.18), transparent 30%),
    radial-gradient(circle at bottom left, rgba(20,61,107,.08), transparent 35%),
    var(--paper);
}

.hero-container{
    width:min(1300px,92%);
    margin:auto;
    display:grid;
    grid-template-columns:1.1fr .9fr;
    gap:80px;
    align-items:center;
}

.hero-subtitle{
    display:inline-block;
    background:var(--yellow);
    color:#000;
    padding:12px 22px;
    border-radius:999px;
    font-weight:700;
    margin-bottom:25px;
}

.hero-content h1{
    margin-bottom:25px;
}

.hero-description{
    max-width:650px;
    margin-bottom:40px;
    font-size:1.15rem;
}

.hero-image{
    text-align:center;
    display:flex;
    justify-content:center;
    align-items:center;
}

.hero-image img{
    width:100%;
    max-width:480px;
    border-radius:24px;
    background:white;
    padding:18px;
    box-shadow:var(--shadow);
    transform:rotate(-2deg);
    transition:transform .4s;
    margin:auto;
}

.hero-image img:hover{
    transform:rotate(0deg) translateY(-10px);
}

.btn-primary{
    display:inline-block;
    background:var(--yellow);
    color:#000;
    text-decoration:none;
    padding:18px 42px;
    border-radius:18px;
    font-weight:800;
    transition:var(--transition);
    box-shadow:0 10px 20px rgba(244,180,0,.25);
    position:relative;
    overflow:hidden;
}

.btn-primary:hover{
    transform:translateY(-4px);
    background:var(--yellow-light);
}

.feature-card,
.faq-item{
    background:var(--card);
    padding:40px;
    border-radius:24px;
    box-shadow:var(--shadow);
    transition:var(--transition);
    border:3px solid transparent;
    will-change:transform;
}

.feature-card:hover,
.faq-item:hover{
    transform:translateY(-8px);
    border-color:var(--yellow);
    box-shadow:var(--shadow-hover);
}

.feature-card h3,
.faq-item h3{
    color:var(--blue);
    margin-bottom:15px;
    font-size:1.4rem;
}

.features-grid{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
    gap:35px;
}

#about-book{
    background:var(--paper-dark);
    border-radius:40px;
    margin:60px auto;
    width:min(1300px,95%);
    padding:80px;
}

#about-book p{
    max-width:900px;
    margin:25px auto;
    text-align:center;
}

.inside-list{
    list-style:none;
    max-width:950px;
    margin:auto;
}

.inside-list li{
    background:white;
    padding:24px 30px;
    margin-bottom:20px;
    border-left:10px solid var(--yellow);
    border-radius:18px;
    box-shadow:var(--shadow);
    transition:transform .3s;
}

.inside-list li:hover{
    transform:translateX(10px);
}

#buy-now{
    background:linear-gradient(135deg, #FFF2C5, #FFE08A);
    border-radius:40px;
    width:min(1300px,95%);
    margin:auto;
    text-align:center;
    padding:100px 40px;
}

footer{
    background:var(--blue-dark);
    color:white;
    text-align:center;
    padding:80px 20px;
    margin-top:120px;
}

footer h3{
    color:var(--yellow);
    margin-bottom:10px;
}

footer p{
    color:rgba(255,255,255,.75);
}

.reading-progress{
    position:fixed;
    top:0;
    left:0;
    height:5px;
    width:0;
    background:linear-gradient(90deg, var(--yellow), var(--yellow-light));
    z-index:9999;
    transition:width .1s linear;
}

@media(max-width:1000px){
    .hero-container{
        grid-template-columns:1fr;
        text-align:center;
    }

    .hero-description{
        margin-left:auto;
        margin-right:auto;
    }
}

@media(max-width:768px){
    section{
        padding:80px 0;
    }

    #about-book,
    #buy-now{
        padding:50px 25px;
    }

    .feature-card,
    .faq-item{
        padding:28px;
    }
}