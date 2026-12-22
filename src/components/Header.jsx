"use client";
import { useState } from "react";
import { Phone, Mail, MapPin, Menu, X, Globe, MessageCircle, ArrowUpRight } from "lucide-react";

const links = [["Home","#home"],["About","#about"],["Services","#services"],["Projects","#projects"],["Testimonials","#testimonials"],["Contact","#contact"]];
export default function Header() {
  const [open,setOpen] = useState(false);
  return <header className="site-header">
    <div className="topbar"><div className="container topbar-inner">
      <div className="topbar-contact">
        <span><Phone size={14}/> +91 98765 43210</span><span><Mail size={14}/> hello@construct.co</span><span><MapPin size={14}/> Chennai, India</span>
      </div><div className="social-links"><span>BUILDING WITH PURPOSE</span><Globe size={15}/><MessageCircle size={15}/></div>
    </div></div>
    <nav className="navbar"><div className="container nav-inner">
      <a href="#home" className="logo"><span className="logo-mark">C</span><span className="logo-copy">CONSTRUCT<span className="logo-dot">.</span><small>BUILDING THE FUTURE</small></span></a>
      <div className="nav-links">{links.map(([label,href])=><a key={label} href={href}>{label}</a>)}</div>
      <a href="#contact" className="nav-button">LET'S TALK <ArrowUpRight size={16}/></a>
      <button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"}>{open?<X/>:<Menu/>}</button>
    </div>
    <div className={`mobile-nav ${open?"mobile-nav-open":""}`}>{links.map(([label,href])=><a key={label} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="mobile-cta" href="#contact" onClick={()=>setOpen(false)}>GET A QUOTE <ArrowUpRight size={16}/></a></div>
    </nav>
  </header>;
}
