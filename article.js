function setupReadingProgress() {
  const bar = document.querySelector('.article-progress');
  const links = [...document.querySelectorAll('.article-aside a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let frame = 0;

  function render() {
    frame = 0;
    const limit = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = limit > 0 ? window.scrollY / limit : 0;
    bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, fraction)) + ')';
    const current = sections.findLastIndex(section => section.getBoundingClientRect().top <= 120);
    for (const [index, link] of links.entries()) {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function requestUpdate() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  render();
}

function setupFlow(flow) {
  const source = flow.querySelector('.flow-source-list');
  const scenarios = [...source.querySelectorAll('[data-scenario]')].map(scenario => ({
    name: scenario.querySelector('h4').textContent,
    steps: [...scenario.querySelectorAll('li')].map(step => ({
      title: step.querySelector('h4').textContent,
      text: step.querySelector('p').textContent,
    })),
  }));

  const ui = flow.querySelector('.flow-ui');
  ui.innerHTML = `
    <div class="scenario-buttons" role="group" aria-label="Choose a scenario"></div>
    <ol class="flow-steps" aria-label="Steps"></ol>
    <div class="flow-track" aria-hidden="true"><span></span></div>
    <div class="flow-readout" aria-live="polite" aria-atomic="true"><h4></h4><p></p></div>
    <div class="lab-controls">
      <button type="button" data-back>← Previous</button>
      <button type="button" data-forward>Next →</button>
    </div>`;

  const options = ui.querySelector('.scenario-buttons');
  const list = ui.querySelector('.flow-steps');
  const progress = ui.querySelector('.flow-track span');
  const title = ui.querySelector('.flow-readout h4');
  const text = ui.querySelector('.flow-readout p');
  const back = ui.querySelector('[data-back]');
  const forward = ui.querySelector('[data-forward]');
  let current = 0;
  let step = 0;
  let readoutMotion;

  const scenarioButtons = scenarios.map((scenario, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = scenario.name;
    button.addEventListener('click', () => selectScenario(index));
    options.append(button);
    return button;
  });

  function showStep(index) {
    const steps = scenarios[current].steps;
    step = Math.max(0, Math.min(steps.length - 1, index));
    for (const [buttonIndex, button] of [...list.querySelectorAll('button')].entries()) {
      if (buttonIndex === step) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    }
    const content = steps[step];
    title.textContent = content.title;
    text.textContent = content.text;
    if (window.Motion && document.documentElement.dataset.motion === 'on') {
      readoutMotion?.cancel();
      readoutMotion = window.Motion.animate(ui.querySelector('.flow-readout'), { opacity: [.45, 1], y: [9, 0] }, {
        duration: .32, ease: [.22, 1, .36, 1],
      });
    }
    progress.style.width = ((step + 1) / steps.length * 100) + '%';
    back.disabled = step === 0;
    forward.disabled = step === steps.length - 1;
  }

  function selectScenario(index) {
    current = index;
    for (const [buttonIndex, button] of scenarioButtons.entries()) {
      button.setAttribute('aria-pressed', String(buttonIndex === index));
    }
    list.replaceChildren();
    for (const [stepIndex, content] of scenarios[index].steps.entries()) {
      const item = document.createElement('li');
      const button = document.createElement('button');
      const number = document.createElement('span');
      const label = document.createElement('span');
      button.type = 'button';
      number.textContent = String(stepIndex + 1).padStart(2, '0');
      number.setAttribute('aria-hidden', 'true');
      label.textContent = content.title;
      button.append(number, label);
      button.addEventListener('click', () => showStep(stepIndex));
      item.append(button);
      list.append(item);
    }
    showStep(0);
  }

  back.addEventListener('click', () => showStep(step - 1));
  forward.addEventListener('click', () => showStep(step + 1));
  selectScenario(0);
  source.hidden = true;
  ui.hidden = false;
}

function setupBattery(lab) {
  const ui = lab.querySelector('.battery-ui');
  const level = lab.querySelector('input[type="range"]');
  const charger = lab.querySelector('[data-ac]');
  const output = lab.querySelector('[data-level]');
  const gauge = lab.querySelector('[data-battery-fill]');
  const status = lab.querySelector('[data-battery-state]');
  let hold = false;

  function render() {
    const percentage = Number(level.value);
    if (charger.checked && percentage >= 80) hold = true;
    if (percentage <= 75) hold = false;
    const mode = !charger.checked ? 'offline' : hold ? 'hold' : 'charging';
    const labels = {
      offline: 'Charger disconnected',
      hold: 'Charging held',
      charging: 'Charging allowed',
    };
    ui.dataset.mode = mode;
    output.value = percentage + '%';
    level.setAttribute('aria-valuetext', percentage + ' percent');
    gauge.style.width = percentage + '%';
    if (status.textContent !== labels[mode]) status.textContent = labels[mode];
  }

  level.addEventListener('input', render);
  charger.addEventListener('change', render);
  for (const button of lab.querySelectorAll('[data-level-set]')) {
    button.addEventListener('click', () => {
      level.value = button.dataset.levelSet;
      render();
    });
  }
  render();
  ui.hidden = false;
}

function setupPractice(lab) {
  const controls = lab.querySelector('.lab-controls');
  const status = lab.querySelector('[data-practice-status]');
  const buttons = [...controls.querySelectorAll('button')];
  const labels = {
    brute: 'Brute force saved · 1 daily credit',
    optimal: 'Optimal saved · 1 daily credit',
    reset: 'Unsolved · 0 daily credits',
  };

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const action = button.dataset.practiceAction;
      for (const option of buttons.filter(item => item.hasAttribute('aria-pressed'))) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      status.textContent = labels[action];
    });
  }
  controls.hidden = false;
}

function setupCodeCopy() {
  if (!navigator.clipboard?.writeText) return;
  for (const pre of document.querySelectorAll('pre')) {
    const code = pre.querySelector('code');
    if (!code) continue;
    const block = document.createElement('div');
    const button = document.createElement('button');
    let reset;
    block.className = 'code-block';
    button.className = 'copy-code';
    button.type = 'button';
    button.textContent = 'Copy';
    button.setAttribute('aria-label', 'Copy code block');
    button.addEventListener('click', async () => {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
      } catch {
        button.textContent = 'Copy unavailable';
      }
      reset = setTimeout(() => { button.textContent = 'Copy'; }, 1800);
    });
    pre.before(block);
    block.append(pre, button);
  }
}

setupReadingProgress();
for (const flow of document.querySelectorAll('[data-flow]')) setupFlow(flow);
for (const battery of document.querySelectorAll('[data-battery]')) setupBattery(battery);
for (const practice of document.querySelectorAll('[data-practice]')) setupPractice(practice);
setupCodeCopy();
