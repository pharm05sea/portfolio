/* 포트폴리오 — portfolio.json 을 읽어 그린다. 매주 카드 한 칸을 JSON 에 더하면 사이트가 자란다. */
(function () {
  "use strict";
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const film = c => /\.mp4$/i.test(c.url);   // 영상 카드: 그림 대신 영상을 넣어 카드 안에서 바로 재생한다

  fetch("portfolio.json").then(r => r.json()).then(P => {
    $("#owner").textContent = P.owner;
    $("#headline").textContent = P.headline;
    $("#intro").textContent = P.intro;
    const slots = Array.from({ length: 9 }, (_, i) => P.cards.find(c => c.week === i + 1));
    $("#cards").innerHTML = slots.map((c, i) => c ? `
      <article class="card${film(c) ? " film" : ""}">
        ${film(c) ? `<div class="screen"><video src="${esc(c.url)}" poster="${esc(c.poster || c.img)}" aria-label="${esc(c.title)}" controls playsinline preload="none"></video><button type="button" class="play" aria-label="영상 재생"></button></div>` : c.img ? `<img src="${esc(c.img)}" alt="${esc(c.title)} 화면" loading="lazy">` : `<div class="noimg">${i + 1}주</div>`}
        <div class="body">
          <div class="wk">${c.week}주</div>
          <h3>${esc(c.title)}</h3>
          <p class="line">${esc(c.line)}</p>
          <div class="judge"><b>내가 내린 판단</b>${esc(c.judgment)}</div>
          ${c.detail ? `<details class="detail"><summary>자세히 — 문제 · 자료 · 판단 기준 · 검증 · 측정된 효과</summary><dl>
            ${[["문제", c.detail.problem], ["사용 자료", c.detail.data], ["판단 기준", c.detail.criteria], ["선택한 개선", c.detail.choice],
               ["구현 기능", (c.detail.features || []).join(" / ")], ["검증 결과", c.detail.verification], ["측정된 업무 효과", c.detail.effect], ["현재 상태", c.detail.status]]
              .filter(x => x[1]).map(x => `<dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd>`).join("")}</dl></details>` : ""}
          <div class="ai">${(c.ai || []).map(a => `<span>${esc(a)}</span>`).join("")}</div>
          ${c.url ? `<a class="go" href="${esc(c.url)}" target="_blank" rel="noopener">${film(c) ? "영상만 크게 보기" : "써 보기"} →</a>` : ""}
        </div>
      </article>` : `
      <article class="card empty"><div class="noimg">${i + 1}주</div>
        <div class="body"><h3>아직</h3><p class="line muted">이 주가 끝나면 한 칸을 채웁니다</p></div></article>`).join("");
    document.querySelectorAll(".screen").forEach(s => {
      const v = s.querySelector("video"), b = s.querySelector("button");
      b.onclick = () => v.play().catch(() => {});
      v.onplay = () => { b.hidden = true; };
      v.onended = () => { b.hidden = false; };
    });

    const p = P.proposal;
    if (p) {
      $("#proposal").hidden = false;
      $("#p-title").textContent = p.title;
      $("#p-ask").textContent = p.ask;
      $("#p-evidence").innerHTML = p.evidence.map(x => `<li>${esc(x)}</li>`).join("");
      $("#p-wrong").innerHTML = p.if_wrong.map(x => `<li>${esc(x)}</li>`).join("");
      $("#p-dont").textContent = p.dont;
    }
    document.body.dataset.ready = "1";
  });
})();
