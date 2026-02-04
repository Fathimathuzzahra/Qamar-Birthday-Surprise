/* hearts */
for(let i=0;i<45;i++){
    let h=document.createElement("div");
    h.className="heart";
    h.innerHTML=Math.random() > 0.5 ? "❤" : "🤍";
    h.style.left=Math.random()*100+"%";
    h.style.fontSize=(16+Math.random()*18)+"px";
    h.style.animationDuration=(8+Math.random()*6)+"s";
    h.style.animationDelay=Math.random()*8+"s";
    document.body.appendChild(h);
}
