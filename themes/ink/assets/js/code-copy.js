(function () {
  if (!navigator.clipboard) return;

  document.querySelectorAll('.prose .highlight').forEach(function (block) {
    var code = block.querySelector('pre > code');
    if (!code) return;

    var btn = document.createElement('button');
    btn.className = 'code-copy';
    btn.type = 'button';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy code to clipboard');

    var timer;
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(code.innerText).then(function () {
        btn.textContent = 'Copied';
        btn.classList.add('copied');
        clearTimeout(timer);
        timer = setTimeout(function () {
          btn.textContent = 'Copy';
          btn.classList.remove('copied');
        }, 1600);
      });
    });

    block.appendChild(btn);
  });
})();
