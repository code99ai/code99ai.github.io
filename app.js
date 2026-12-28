document.documentElement.classList.add("js");
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const nav = $("nav");
$("#menu").onclick = (e) =>
  e.target.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.onclick = () => nav.classList.remove("open");
addEventListener(
  "scroll",
  () => {
    const d = document.documentElement;
    $("#bar").style.width =
      (100 * scrollY) / (d.scrollHeight - innerHeight) + "%";
  },
  { passive: true },
);
$$(".tabs").forEach((t) => {
  const b = [...t.children],
    p = b.map((x) => $("#" + x.dataset.p));
  const show = (i) =>
    b.forEach((x, j) => {
      x.setAttribute("aria-selected", i == j);
      p[j].hidden = i != j;
    });
  b.forEach((x, i) => (x.onclick = () => show(i)));
  show(0);
});
const r = $("#wk");
if (r) {
  const u = () => {
    const n = +r.value,
      d = window.WEEKS[n - 1];
    $("#wn").textContent = "Week " + n;
    $("#wt").textContent = d;
    $("#wc").textContent =
      n + " coding rounds and up to " + n + " mock interviews so far";
  };
  r.oninput = u;
  u();
}
const f = $("#enq");
if (f)
  f.onsubmit = (e) => {
    e.preventDefault();
    open(
      "https://wa.me/919096100340?text=" +
        encodeURIComponent(
          "Hi Code99AI, I am " +
            $("#nm").value +
            " (" +
            $("#bg").value +
            "). I'm interested in the 12-week Industry Ready AI agent programme. Please share the next batch date, fees, admission task and schedule.",
        ),
      "_blank",
    );
  };
