(() => {
  let nextId = 0;
  const opened = new Set();
  function mount(panel, { key, inline = false } = {}) {
    if (!panel || panel.hasAttribute("data-lulu-mounted") || (key && opened.has(key))) return;
    panel.dataset.luluMounted = "";
    const control = document.createElement("button");
    control.type = "button";
    control.className = "lulu-question-card";
    control.setAttribute("aria-label", "Open Lulu's question");
    control.setAttribute("aria-expanded", "false");
    panel.id ||= "lulu-question-" + ++nextId;
    control.setAttribute("aria-controls", panel.id);
    control.innerHTML = '<span class="lulu-question-art" aria-hidden="true"><img src="./lulu-picture-b876a6db3ac4.webp" alt="" width="48" height="48"><span class="lulu-question-mark">❓</span></span><span>Your turn!</span>';
    if (inline) panel.prepend(control);
    else panel.before(control);
    let content = panel;
    if (inline) {
      content = document.createElement("div");
      content.id = "lulu-question-content-" + ++nextId;
      control.setAttribute("aria-controls",content.id);
      while (control.nextSibling) content.append(control.nextSibling);
      panel.append(content);
    }
    content.classList.add("lulu-question-content");
    content.hidden = true;
    control.addEventListener("click", () => {
      if (key) opened.add(key);
      control.setAttribute("aria-expanded", "true");
      content.hidden = false;
      content.classList.add("lulu-question-enter");
      const prompt = content.querySelector("[data-lulu-prompt], h2, h3, legend, label, strong") || content.querySelector("p") || content;
      prompt.tabIndex = -1;
      prompt.focus({preventScroll:true});
      control.hidden = true;
    }, {once:true});
  }
  window.luluQuestionCard = { mount };
})();
