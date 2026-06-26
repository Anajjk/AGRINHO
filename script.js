function scrollToSection(id){
  document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

// 🌙 MODO ESCURO
function toggleDarkMode(){
  document.body.classList.toggle("dark");
}
