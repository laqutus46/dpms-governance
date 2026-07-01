document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav a, .cta-row a");
  navLinks.forEach(link => link.addEventListener("click", e => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }
  }));

  const submitBtn = document.querySelector("#submission .btn-primary");
  if (submitBtn) {
    submitBtn.addEventListener("click", e => {
      e.preventDefault();
      alert("Concept prototype: this button will later connect to SharePoint, Power Automate, or a custom form.");
    });
  }
});
