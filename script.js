document.querySelectorAll('.menu-tab').forEach(function (tab) {
  tab.addEventListener('click', function () {
    document.querySelectorAll('.menu-tab').forEach(function (t) { t.classList.remove('active'); });
    document.querySelectorAll('.menu-panel').forEach(function (p) { p.classList.remove('active'); });
    tab.classList.add('active');
    var panel = document.getElementById(tab.dataset.tab);
    if (panel) panel.classList.add('active');
  });
});
