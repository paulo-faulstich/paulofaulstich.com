/* Fintech Cookbook live ledger: sandbox events, fake data. Used by /fintech-cookbook/ and the home page. */
(function () {
  var R = [
    ["refund", "$42.00", "auto-approved", "ok"], ["refund", "$480.00", "needs approval", "wait"],
    ["refund", "$42.00", "duplicate · blocked", "no"], ["kyb", "m_1043", "ofac: no match", "ok"],
    ["kyb", "m_1088", "ubo 1/2 · review", "wait"], ["payout", "BRL 2,500.00", "pix.in received", "ok"],
    ["payout", "USD 487.31", "ach.out initiated", "ok"], ["recon", "1,284 rows", "3 exceptions", "wait"],
    ["agent", "GET /quote", "$0.02 · within budget", "ok"], ["agent", "POST /buy", "$12.00 · over budget", "no"],
    ["ledger", "txn_0193", "dr 42.00 · cr 42.00", "ok"], ["card", "auth 61.20", "approved", "ok"],
    ["chargeback", "cb_221", "evidence sent", "wait"], ["sanctions", "w_772", "possible match · hold", "no"]
  ];
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  document.querySelectorAll("[data-ledger]").forEach(function (el, k) {
    var max = +el.getAttribute("data-ledger") || 24, seed = 7 + k * 13;
    var clock = new Date(); clock.setSeconds(clock.getSeconds() - max * 25);
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    function row(fresh) {
      clock = new Date(clock.getTime() + (4 + Math.floor(rnd() * 40)) * 1000);
      var r = R[Math.floor(rnd() * R.length)], d = document.createElement("div");
      d.className = "lr" + (fresh ? " new" : "");
      d.innerHTML = '<span class="t">' + pad(clock.getHours()) + ":" + pad(clock.getMinutes()) + ":" + pad(clock.getSeconds()) +
        '</span><span class="k">' + r[0] + '</span><span class="v">' + r[1] + '</span><span class="' + r[3] + '">' + r[2] + "</span>";
      return d;
    }
    for (var i = 0; i < max; i++) el.insertBefore(row(false), el.firstChild);
    if (still) return;
    setInterval(function () {
      if (document.hidden) return;
      el.insertBefore(row(true), el.firstChild);
      while (el.children.length > max) el.removeChild(el.lastChild);
    }, 1900);
  });
})();
