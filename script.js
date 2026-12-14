const form=document.querySelector("#contact-form");
if(form){form.addEventListener("submit",function(e){e.preventDefault();const name=document.querySelector("#name").value.trim();alert(`Thank you${name ? ", "+name : ""}! Your message has been prepared. Please call the hotel to confirm your request.`);form.reset();});}
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
