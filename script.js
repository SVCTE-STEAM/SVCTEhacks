document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.reg-form').forEach(function (form) {
    const confirmMsg = form.nextElementSibling;
    const boxes = [...form.querySelectorAll('input[type="checkbox"]')];
    const error = form.querySelector('.form-error');

    boxes.forEach(function (b) {
      b.addEventListener('change', function () { if (error) error.hidden = true; });
    });

    form.addEventListener('submit', function (e) {
      if (boxes.length && !boxes.some(function (b) { return b.checked; })) {
        e.preventDefault();
        if (error) error.hidden = false;
        return;
      }
      setTimeout(function () { form.reset(); }, 0);
      if (confirmMsg && confirmMsg.classList.contains('reg-confirm')) {
        form.hidden = true;
        confirmMsg.hidden = false;
        setTimeout(function () {
          confirmMsg.hidden = true;
          form.hidden = false;
        }, 7000);
      }
    });
  });

  // Deep links: #mentor opens the Mentor/Judge tab, #video the Video invite tab, etc.
  const tabHashes = {
    mentor: 'tab-mentor-btn', judge: 'tab-mentor-btn', 'mentor-judge': 'tab-mentor-btn',
    teacher: 'tab-interest-btn', counselor: 'tab-interest-btn',
    video: 'tab-video-btn'
  };
  const tabHashFor = { 'tab-mentor-btn': 'mentor', 'tab-interest-btn': 'teacher', 'tab-video-btn': 'video' };

  function activateTab(tab) {
    const tabList = tab.closest('[role="tablist"]');
    [...tabList.querySelectorAll('.tb-tab')].forEach(function (t) {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
    });
  }

  document.querySelectorAll('[role="tablist"] .tb-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      activateTab(tab);
      const hash = tabHashFor[tab.id];
      if (hash && history.replaceState) history.replaceState(null, '', '#' + hash);
    });
  });

  function openTabFromHash() {
    const id = tabHashes[location.hash.slice(1).toLowerCase()];
    const tab = id && document.getElementById(id);
    if (!tab) return;
    activateTab(tab);
    const section = tab.closest('section');
    if (section) section.scrollIntoView();
  }
  openTabFromHash();
  window.addEventListener('hashchange', openTabFromHash);
});
