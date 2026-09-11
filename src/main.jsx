import React, {useState} from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight, Check, ChevronDown, Droplets, HeartPulse, Leaf,
  ShieldCheck, Menu, X, Phone, Mail, MapPin, FlaskConical,
  Factory, Wrench, Sparkles, Quote, Send
} from "lucide-react";
import "./styles.css";

const A="/images/";

function Logo(){
  return <a className="logo" href="#home" aria-label="We Care home">
    <span className="logo-mark"><Droplets size={25}/></span>
    <span><b>WE CARE</b><small>PURE WATER • PURE LIFE</small></span>
  </a>
}

const reasons=[
  {icon:Droplets,title:"100% Pure Water",text:"Advanced purification designed for safe, dependable water."},
  {icon:HeartPulse,title:"Healthy Living",text:"Better water for healthier homes, teams and communities."},
  {icon:Leaf,title:"Eco Friendly",text:"Smarter systems that help reduce waste and protect resources."},
  {icon:ShieldCheck,title:"Trusted Quality",text:"Reliable products, professional installation and support."}
];

const products=[
  {image:"home-water.webp",tag:"Home & Office",title:"RO Water Purifiers",text:"Modern purification systems for everyday drinking water.",features:["Multi-stage filtration","Compact premium design","Professional installation"]},
  {image:"industrial-system.webp",tag:"Large Scale",title:"Industrial Systems",text:"Robust treatment solutions for demanding industrial applications.",features:["High-capacity treatment","Engineered to your need","Service support"]},
  {image:"water-testing.webp",tag:"Quality Analysis",title:"Water Testing",text:"Understand your water with practical testing and treatment guidance.",features:["Water quality assessment","Treatment recommendation","Clear reporting"]},
  {image:"amc-support.webp",tag:"After Sales",title:"AMC & Support",text:"Ongoing maintenance to keep your water system performing at its best.",features:["Preventive maintenance","Fast service support","System health checks"]}
];

const audiences=[
  {image:"residential.jpg",title:"Homes",text:"Safe, great-tasting water for your family."},
  {image:"office.webp",title:"Offices",text:"Reliable drinking water for productive workplaces."},
  {image:"hospital.webp",title:"Hospitals",text:"Dependable purification where water quality matters most."},
  {image:"industrial.jpeg",title:"Industries",text:"Scalable water treatment for operational needs."}
];

const faqs=[
  ["Which water purifier is right for my home?","It depends on your source water, TDS, usage and the contaminants that need to be treated. We can help you choose the right system after a quick assessment."],
  ["Do you provide installation and maintenance?","Yes. We Care provides professional installation, preventive maintenance and AMC/support for suitable systems."],
  ["Can you handle industrial water requirements?","Yes. We can assess the application and recommend an appropriate treatment approach based on capacity and water quality."],
  ["How can I request a water test?","Use the Get a Quote button or contact our team. Share your location and water source and we will guide you on the next step."]
];

function App(){
  const [open,setOpen]=useState(null);
  const [menu,setMenu]=useState(false);
  const [sent,setSent]=useState(false);

  const scrollTo=(id)=>{setMenu(false);document.getElementById(id)?.scrollIntoView({behavior:"smooth"})};

  return <div>
    <div className="topbar"><div>Pure <b>•</b> Safe <b>•</b> Healthy</div><div className="top-contact">Call us: <b>+91 98765 43210</b></div></div>
    <header className="nav">
      <Logo/>
      <nav className={menu?"open":""}>
        {["home","about","products","services","why-us","blog","contact"].map((x)=>
          <button key={x} onClick={()=>scrollTo(x==="why-us"?"why-us":x)}>{x.replace("-", " ")}</button>
        )}
        <button className="nav-cta" onClick={()=>scrollTo("contact")}>Get a Quote <ArrowRight size={16}/></button>
      </nav>
      <button className="menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
    </header>

    <main id="home">
      <section className="hero">
        <div className="hero-bg"></div><div className="hero-shade"></div>
        <div className="water-orb orb1"></div><div className="water-orb orb2"></div>
        <div className="hero-content">
          <div className="eyebrow"><span className="dot"></span> CLEAN WATER • BETTER LIVING</div>
          <h1>Clean Water,<br/><em>Better Life.</em></h1>
          <p className="hero-lead">We Care for your health and the planet with advanced water purification and treatment solutions for homes, offices, institutions and industries.</p>
          <div className="hero-actions">
            <button className="primary" onClick={()=>scrollTo("products")}>Explore Solutions <ArrowRight/></button>
            <button className="ghost" onClick={()=>scrollTo("about")}>Learn More</button>
          </div>
          <div className="hero-trust"><span><Check/> Quality focused</span><span><Check/> Expert support</span><span><Check/> Sustainable thinking</span></div>
        </div>
        <div className="hero-card">
          <div className="mini-icon"><Droplets/></div>
          <div><strong>Water quality matters.</strong><span>Let's find the right solution for you.</span></div>
          <button onClick={()=>scrollTo("contact")}><ArrowRight/></button>
        </div>
        <div className="scroll-cue"><span></span> SCROLL TO EXPLORE</div>
      </section>

      <section className="stats">
        <div><strong>4+</strong><span>Solution categories</span></div>
        <div><strong>360°</strong><span>Water care approach</span></div>
        <div><strong>24/7</strong><span>Support mindset</span></div>
        <div><strong>100%</strong><span>Care for quality</span></div>
      </section>

      <section id="why-us" className="section why">
        <div className="section-head centered"><span className="kicker">WHY CHOOSE WE CARE?</span><h2>Water you can <em>trust.</em></h2><p>From the first drop to long-term support, every part of our approach is designed around quality, health and responsibility.</p></div>
        <div className="reason-grid">{reasons.map(({icon:Icon,title,text})=><article className="reason" key={title}><div className="icon-wrap"><Icon/></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section id="products" className="section solutions">
        <div className="section-head"><div><span className="kicker">OUR SOLUTIONS</span><h2>Built for every <em>drop.</em></h2></div><p>Purpose-built water solutions for everyday drinking water, larger systems and ongoing care.</p></div>
        <div className="product-grid">{products.map((p,i)=><article className="product" key={p.title}>
          <div className="product-image"><img src={A+p.image} alt=""/></div>
          <div className="product-body"><span className="tag">{p.tag}</span><h3>{p.title}</h3><p>{p.text}</p><ul>{p.features.map(f=><li key={f}><Check size={15}/>{f}</li>)}</ul><button onClick={()=>scrollTo("contact")}>Know More <ArrowRight size={17}/></button></div>
        </article>)}</div>
      </section>

      <section id="about" className="split-section">
        <div className="split-image"><img src={A+"about-water-treatment.webp"} alt="Water treatment"/></div>
        <div className="split-copy"><span className="kicker">ABOUT WE CARE</span><h2>More than purification.<br/><em>A promise of care.</em></h2><p>We believe clean water should be dependable, accessible and responsibly delivered. Our focus is to pair practical water technology with thoughtful service so customers can feel confident about every drop.</p>
          <div className="check-list"><span><Check/> Water-first thinking</span><span><Check/> Professional guidance</span><span><Check/> Long-term support</span><span><Check/> Responsible solutions</span></div>
          <button className="primary small" onClick={()=>scrollTo("contact")}>Talk to We Care <ArrowRight/></button>
        </div>
      </section>

      <section id="services" className="section audience">
        <div className="section-head centered"><span className="kicker">WHO WE SERVE</span><h2>Solutions that fit your <em>world.</em></h2><p>From a family kitchen to a large facility, the need is different — our approach adapts.</p></div>
        <div className="audience-grid">{audiences.map(a=><article className="audience-card" key={a.title}><img src={A+a.image}/><div><span>WE CARE</span><h3>{a.title}</h3><p>{a.text}</p><ArrowRight/></div></article>)}</div>
      </section>

      <section className="blue-band">
        <div className="band-glow"></div><div><span className="kicker light">MAKE EVERY DROP COUNT</span><h2>Let's save water <em>together.</em></h2><p>Better water choices today can create a cleaner, healthier tomorrow.</p></div>
        <button className="light-btn" onClick={()=>scrollTo("contact")}>Contact Us <ArrowRight/></button>
      </section>

      <section className="section process">
        <div className="section-head centered"><span className="kicker">HOW IT WORKS</span><h2>Simple. Clear. <em>Careful.</em></h2></div>
        <div className="steps">{[["01","Understand","We learn about your water source, usage and goals."],["02","Recommend","We suggest a practical solution matched to your needs."],["03","Install","Our team helps set up the system properly."],["04","Support","We stay with you through maintenance and service."]].map(s=><div className="step" key={s[0]}><b>{s[0]}</b><span></span><h3>{s[1]}</h3><p>{s[2]}</p></div>)}</div>
      </section>

      <section id="blog" className="testimonial">
        <div className="quote-mark"><Quote/></div><blockquote>“Clean water isn't just a product. It's something we should be able to <em>trust every day.</em>”</blockquote><div className="quote-line"></div><span>THE WE CARE PROMISE</span>
      </section>

      <section className="section faq">
        <div className="section-head"><div><span className="kicker">FAQ</span><h2>Questions, <em>answered.</em></h2></div><p>Need a more specific answer? Our team is happy to help you choose the right water solution.</p></div>
        <div className="faq-list">{faqs.map(([q,a],i)=><div className={"faq-item "+(open===i?"active":"")} key={q}><button onClick={()=>setOpen(open===i?null:i)}><span>{q}</span><ChevronDown/></button>{open===i&&<div className="faq-answer">{a}</div>}</div>)}</div>
      </section>

      <section id="contact" className="contact">
        <div className="contact-copy"><span className="kicker light">GET IN TOUCH</span><h2>Let's find the right water solution <em>for you.</em></h2><p>Tell us what you need and our team will get back to you with the next steps.</p>
          <div className="contact-details"><span><Phone/> +91 98765 43210</span><span><Mail/> hello@wecarewater.in</span><span><MapPin/> Bangalore, India</span></div>
        </div>
        <form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true);}}>
          <div className="field-row"><label>Name<input required placeholder="Your name"/></label><label>Phone<input required placeholder="+91"/></label></div>
          <label>Email<input type="email" placeholder="you@example.com"/></label>
          <label>What do you need?<select><option>Home / Office Purifier</option><option>Industrial Water System</option><option>Water Testing</option><option>AMC & Support</option></select></label>
          <label>Message<textarea rows="3" placeholder="Tell us briefly about your requirement"></textarea></label>
          <button className="primary full" type="submit">{sent?"Request Sent ✓":"Request a Quote"} <Send size={17}/></button>
        </form>
      </section>
    </main>

    <footer>
      <div className="footer-main"><Logo/><p>Clean water. Better living.<br/>Care for your health and the planet.</p>
        <div><h4>Quick Links</h4><button onClick={()=>scrollTo("about")}>About</button><button onClick={()=>scrollTo("products")}>Solutions</button><button onClick={()=>scrollTo("services")}>Who We Serve</button></div>
        <div><h4>Contact</h4><span>+91 98765 43210</span><span>hello@wecarewater.in</span><span>Bangalore, India</span></div>
        <div><h4>Follow</h4><div className="socials"><span>in</span><span>▶</span><span>f</span><span>𝕏</span></div></div>
      </div>
      <div className="copyright">© 2026 We Care Water. All rights reserved. <span>Every drop matters.</span></div>
    </footer>
  </div>
}
createRoot(document.getElementById("root")).render(<App/>);
