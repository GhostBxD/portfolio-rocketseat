const elements =  document.querySelectorAll("[data-animate]");


const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entries.isIntersecting){
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }
  })
});

elements.forEach(el => observer.observe(el));

const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500 ) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo ({
    top:0,
    behavior: "smooth"
  });
});