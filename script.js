// 1. 平滑滚动
function scrollToSection(selector) {
  document.querySelector(selector).scrollIntoView({ behavior: "smooth" });
}

// 2. 动态年份
document.getElementById("year").textContent = new Date().getFullYear();

// 3. 导航高亮（简单版）
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const links = document.querySelectorAll(".nav-links a");
  let cur = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop;
    if (scrollY >= top - 100) cur = sec.getAttribute("id");
  });
  links.forEach((a) => {
    a.style.background = "";
    if (a.getAttribute("href") === `#${cur}`) {
      a.style.background = "var(--purple)";
      a.style.color = "#fff";
    }
  });
});