"use client";
import { useEffect } from "react";
export default function RevealOnScroll(){
  useEffect(()=>{
    const targets=document.querySelectorAll(".features-heading,.feature-card,.about-image-wrapper,.about-content,.services-grid,.consultation-inner,.process-content,.process-image,.projects-heading,.project-card,.quote-content,.quote-form,.testimonials-heading,.testimonial-card");
    targets.forEach((el,i)=>{el.classList.add("reveal");el.style.setProperty("--reveal-delay",`${(i%4)*90}ms`)});
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}
    }),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
    targets.forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  },[]);
  return null;
}
