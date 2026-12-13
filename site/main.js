const $ = (i) => document.getElementById(i), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const X = 'target="_blank" rel="noopener"';

// 강의 목록
$("list").innerHTML = [
  ["바이브 코딩 & 바이브 디자인", "인프런, 5편 무료", "after", "https://inf.run/vHnSV"],
  ["비전공자도 쉽게 배우는 클로드 디자인", "인프런", "claude-design", "https://www.inflearn.com/course/claude-design-for-no?cid=342120"],
  ["디자인 시스템 with 피그마", "인프런", "designSystem", "https://www.inflearn.com/course/%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C-with-%ED%94%BC%EA%B7%B8%EB%A7%88?cid=329506"],
  ["웹 애니메이션 개발 가이드", "인프런", "gsap", "https://www.inflearn.com/course/%EC%9B%B9-%EC%95%A0%EB%8B%88%EB%A9%94%EC%9D%B4%EC%85%98-gsap-3?cid=331914"],
  ["업무에 바로 쓰는 피그마", "멀티캠퍼스", "multi-figma", "https://m.multicampus.com/course/crsDetail?corsCd=FA01IM"],
  ["피그마와 테일윈드", "멀티캠퍼스", "multi-tailwind", "https://m.multicampus.com/course/crsDetail?corsCd=FA0164"],
  ["시스템 설계력을 키우는 피그마", "클래스유", "classu", "https://www.classu.co.kr/class/classDetail/19444"],
  ["자바스크립트", "유튜브, 무료", "js", "https://www.youtube.com/@%EB%B2%94%EC%8C%A4-u1u"],
].map(([t, s, i, u], n) => `<li${n ? "" : ' class="new"'}><a href="${u}" ${X}><img src="a/${i}.webp" alt=""><span><b>${t}</b>${s}</span><em>보기</em></a></li>`).join("");

// 스크롤: 사진은 천천히 따라오고, 흰 버튼이 사라지면 위쪽 막대가 내려온다
const tabs = document.querySelector(".tabs"), photo = $("photo");
function onScroll() {
  const y = scrollY;
  if (!still) photo.style.transform = y < 0 ? `translateY(${y}px) scale(${1 - y / 500})` : `translateY(${y * 0.1}px)`;
  $("veil").style.opacity = Math.min(1, Math.max(0, (y - 40) / 260));
  document.body.classList.toggle("scrolled", $("cta").getBoundingClientRect().bottom < 12);
  document.body.classList.toggle("stuck", tabs.getBoundingClientRect().top <= 60);
}
addEventListener("scroll", onScroll, { passive: true });

// 탭: 누르거나 옆으로 밀어서 넘긴다
const pager = $("pager"), panels = [...pager.children], btns = [...tabs.querySelectorAll("button")];
let cur = 0;
const fit = () => (pager.style.height = panels[cur].offsetHeight + "px");
function select(i) {
  cur = i;
  btns.forEach((b, n) => { b.setAttribute("aria-selected", n === i); b.tabIndex = n === i ? 0 : -1; panels[n].inert = n !== i; });
  fit();
}
function go(i) {
  select(i);
  pager.scrollTo({ left: i * pager.clientWidth, behavior: still ? "instant" : "smooth" });
  if (document.body.classList.contains("stuck")) scrollTo({ top: pager.getBoundingClientRect().top + scrollY - 108, behavior: "instant" });
}
btns.forEach((b, i) => {
  b.onclick = () => go(i);
  b.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (i + d + 3) % 3; go(n); btns[n].focus(); } };
});
let settle;
pager.addEventListener("scroll", () => {
  const p = pager.scrollLeft / pager.clientWidth;
  $("ink").style.setProperty("--i", p);
  clearTimeout(settle);
  settle = setTimeout(() => { const n = Math.round(p); if (n !== cur) select(n); }, 90);
}, { passive: true });
new ResizeObserver(fit).observe(panels[0]);
addEventListener("load", fit);
// 예전 주소에서 넘어오면 맞는 탭을 열어 준다
const at = { "#lecture": 1, "#book": 2 }[location.hash];
if (at) addEventListener("load", () => { go(at); tabs.scrollIntoView({ block: "center" }); });

// 작업물을 누르면 아래에서 올라오는 시트
const G = "https://simseonbeom.github.io/";
const INFO = {
  studio: ["8B-Studio", "스크롤하면 3D 인물이 돌아서는 스튜디오 포트폴리오예요.", G + "portfolio/"],
  bridge: ["Bridge", "스크롤하면 글자가 흩어졌다 모이고 갤러리로 이어져요. 인터랙티브 웹 수업에서 만든 클론 코딩 예제예요.", G + "Bridge/build/"],
  lumea: ["LUMÉA", "세럼 제품 상세페이지예요. 첫 화면에서 제품이 천천히 떠다녀요.", G + "lumea-detail-page/"],
  haven: ["HAVEN", "라운지체어 하나를 소개하는 랜딩 페이지예요.", G + "haven-website/"],
  orae: ["ORAE", "나무 가구 브랜드를 주제로 한 모션 스터디예요. 스크롤하면 사진 속으로 들어가요.", G + "orae-motion/"],
  plain: ["PLAIN", "스킨케어 브랜드 사이트예요. Next.js와 GSAP으로 만들었어요.", G + "cosmetic-website/"],
  crackpot: ["CRACKPOT", "AI로 만든 게임이에요. 항아리를 깨고 고물 총을 주우며 내려가는 로그라이크 슈터로, 스팀에 출시할 예정이에요.", G + "crackpot/"],
};
const sheet = $("sheet"), ease = "cubic-bezier(.2,.85,.25,1)";
document.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => {
  const [t, d, u] = INFO[b.dataset.k], m = b.querySelector("img,video").cloneNode(true);
  m.removeAttribute("loading"); if (m.tagName === "VIDEO") m.muted = true;
  $("media").replaceChildren(m); $("sh").textContent = t; $("sp").textContent = d;
  $("sa").hidden = !u; if (u) $("sa").href = u;
  sheet.style.transform = ""; sheet.showModal(); document.documentElement.style.overflow = "hidden";
  if (!still) sheet.animate([{ transform: "translateY(100%)" }, { transform: "none" }], { duration: 340, easing: ease });
  m.play?.().catch(() => {});
}));
async function hide(from = 0) {
  if (!still) await sheet.animate([{ transform: `translateY(${from}px)` }, { transform: "translateY(100%)" }], { duration: 200, easing: "ease-in" }).finished;
  sheet.close();
}
sheet.addEventListener("close", () => { document.documentElement.style.overflow = ""; $("media").replaceChildren(); });
sheet.addEventListener("cancel", (e) => { e.preventDefault(); hide(); });
$("close").onclick = () => hide();
sheet.addEventListener("click", (e) => { if (e.target === sheet && e.clientY < sheet.getBoundingClientRect().top) hide(); });
let y0 = null, dy = 0, t0 = 0;
sheet.addEventListener("pointerdown", (e) => { if (e.target.closest("a,button")) return; y0 = e.clientY; dy = 0; t0 = e.timeStamp; sheet.setPointerCapture(e.pointerId); });
sheet.addEventListener("pointermove", (e) => { if (y0 === null) return; dy = e.clientY - y0; sheet.style.transform = `translateY(${dy > 0 ? dy : dy * 0.15}px)`; });
const up = (e) => {
  if (y0 === null) return; y0 = null; sheet.style.transform = "";
  if (dy > 110 || (dy > 24 && dy / (e.timeStamp - t0) > 0.6)) hide(dy);
  else if (!still && dy) sheet.animate([{ transform: `translateY(${dy > 0 ? dy : dy * 0.15}px)` }, { transform: "none" }], { duration: 260, easing: ease });
};
sheet.addEventListener("pointerup", up); sheet.addEventListener("pointercancel", up);

// 공유: 휴대폰은 공유 창, 안 되면 주소 복사
$("share").onclick = async () => {
  const url = "https://simseonbeom.github.io/instagram-site/";
  try { if (navigator.share) return await navigator.share({ title: "범쌤", url }); await navigator.clipboard.writeText(url); }
  catch (e) { if (e.name === "AbortError") return; $("toast").textContent = "공유하지 못했어요"; return flash(); }
  $("toast").textContent = "주소를 복사했어요"; flash();
};
const flash = () => { $("toast").classList.add("on"); setTimeout(() => $("toast").classList.remove("on"), 1800); };
// 영상은 화면에 보일 때만 불러와서 재생한다
if (!still) {
  const eye = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting: on }) => (on ? v.play().catch(() => {}) : v.pause())), { threshold: 0.2 });
  document.querySelectorAll(".grid video").forEach((v) => eye.observe(v));
}
onScroll();
