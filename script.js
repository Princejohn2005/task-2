(function(){
    const textarea = document.getElementById('inputText');
    const progressFill = document.getElementById('progressFill');
    const progressBar = document.getElementById('progressBar');
    const progressPercent = document.getElementById('progressPercent');
    const charCount = document.getElementById('charCount');
    const leftCount = document.getElementById('leftCount');
    const maxCountSpan = document.getElementById('maxCount');

    // configurable maximum (reads from data attribute; fallback to 200)
    const defaultMax = parseInt(textarea.dataset.maxlength, 10) || 200;
    let maxLen = defaultMax;
    maxCountSpan.textContent = maxLen;

    function update(){
      const val = textarea.value || '';
      const len = val.length;
      // calculate ratio and percent (clamped to 100% max)
      const ratio = Math.min(len / maxLen, 1);
      const percent = Math.round(ratio * 100);

      // update widths and attributes
      progressFill.style.width = percent + '%';
      progressBar.setAttribute('aria-valuenow', String(percent));
      progressPercent.textContent = percent + '%';

      // update text meta
      charCount.textContent = len + ' / ' + maxLen + ' chars';
      leftCount.textContent = Math.max(maxLen - len, 0) + ' left';

      // update color state (remove previous state classes first)
      progressFill.classList.remove('state-good','state-warn','state-danger');
      if (percent >= 100){
        progressFill.classList.add('state-danger');
      } else if (percent >= 80){
        progressFill.classList.add('state-warn');
      } else {
        progressFill.classList.add('state-good');
      }

      // small visual tweak: when empty, hide percent pill and round corners
      if (percent === 0){
        progressPercent.style.opacity = '0';
        progressPercent.style.transform = 'translateX(6px)';
      } else {
        progressPercent.style.opacity = '1';
        progressPercent.style.transform = 'translateX(0)';
      }
    }

    // update on input in real time
    textarea.addEventListener('input', update);

    // initialize (in case textarea has prefilled content)
    update();

    // Optional: allow changing the data-maxlength by double-clicking the help text (for demo only)
    document.getElementById('helpText').addEventListener('dblclick', function(){
      const n = prompt('Change maximum chars (current: ' + maxLen + ')', String(maxLen));
      const parsed = parseInt(n,10);
      if (!Number.isNaN(parsed) && parsed > 0){
        maxLen = parsed;
        textarea.dataset.maxlength = String(parsed);
        maxCountSpan.textContent = parsed;
        update();
      }
    });

    // Accessibility: allow keyboard focus to announce progress
    textarea.addEventListener('keyup', function(e){
      // announce only on non-control keys
      if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Delete'){
        progressBar.setAttribute('aria-live','polite');
      }
    });

  })();