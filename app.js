(function(){
  var MAIL="bionormblr.solutions@gmail.com",KEY="bionorm-quote";
  function load(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){return[]}}
  function save(l){try{localStorage.setItem(KEY,JSON.stringify(l))}catch(e){}}
  var list=load();
  function toast(t){var d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},1800)}

  function sync(){
    var pill=document.getElementById("pill"),n=document.getElementById("pn");
    if(pill){pill.hidden=!list.length||/contact\.html$/.test(location.pathname);n.textContent=list.length}
    document.querySelectorAll("[data-add]").forEach(function(b){
      var on=list.indexOf(b.dataset.add)>-1;b.setAttribute("aria-pressed",on);b.textContent=on?"Added to quote list":"Add to quote list";
    });
    var q=document.getElementById("qlist");
    if(q){
      q.innerHTML="";
      list.forEach(function(name){
        var b=document.createElement("button");b.type="button";b.textContent=name+" ×";b.setAttribute("aria-label","Remove "+name);
        b.addEventListener("click",function(){list.splice(list.indexOf(name),1);save(list);sync()});q.appendChild(b);
      });
      document.getElementById("qhint").hidden=list.length>0;
      document.getElementById("qclear").hidden=!list.length;
      var body="Hello Bionorm Solutions,\n\nI’d like a quotation for:\n"+(list.length?list.map(function(x){return "- "+x+" (quantity: )"}).join("\n"):"- (please list your requirement here)")+"\n\nName:\nLab / hospital:\nPhone:\nDelivery location:\n\nThank you.";
      var su="Quotation request – Bionorm Solutions";
      document.getElementById("gmail").href="https://mail.google.com/mail/?view=cm&fs=1&to="+MAIL+"&su="+encodeURIComponent(su)+"&body="+encodeURIComponent(body);
      document.getElementById("mailapp").href="mailto:"+MAIL+"?subject="+encodeURIComponent(su)+"&body="+encodeURIComponent(body);
    }
  }
  document.addEventListener("click",function(e){
    var a=e.target.closest("[data-add]");
    if(a){var n=a.dataset.add,i=list.indexOf(n);i<0?list.push(n):list.splice(i,1);save(list);sync();return}
    var c=e.target.closest("[data-copy]");
    if(c){var t=c.dataset.copy;
      (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){toast("Copied "+t)},function(){toast("Press and hold to copy: "+t)})}
  });
  var clr=document.getElementById("qclear");
  if(clr)clr.addEventListener("click",function(){list=[];save(list);sync()});

  var g=document.getElementById("nuclei"),box=document.getElementById("slide");
  if(g&&box){
    var ns="http://www.w3.org/2000/svg",s=7;
    var r=function(){s=(s*9301+49297)%233280;return s/233280};
    for(var k=0;k<90;k++){var c=document.createElementNS(ns,"circle");c.setAttribute("class","nuc");c.setAttribute("cx",140+r()*210);c.setAttribute("cy",45+r()*110);c.setAttribute("r",2+r()*2.6);g.appendChild(c)}
    var stain=function(){box.classList.remove("stained");void box.offsetWidth;setTimeout(function(){box.classList.add("stained")},350)};
    document.getElementById("replay").addEventListener("click",stain);stain();
  }
  sync();
})();
