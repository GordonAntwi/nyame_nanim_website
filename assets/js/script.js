
// Simple JS for small interactions
document.addEventListener('DOMContentLoaded', function(){
  // Smooth scrolling for internal links (if any)
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
    anchor.addEventListener('click', function(e){
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    });
  });
});
