(function () {
  'use strict';
  const firmwareEl = document.getElementById('firmware');
  const stateEl = document.getElementById('device-state');
  const noteEl = document.getElementById('device-note');
  const refreshButton = document.getElementById('refresh');

  function parseFirmware(ua) {
    const match = /PlayStation\s+4\s*[\/\s]\s*(\d{1,2})\.(\d{1,2})/i.exec(ua || '');
    if (!match) return null;
    return `${Number(match[1])}.${String(Number(match[2])).padStart(2, '0')}`;
  }

  function update() {
    const ua = navigator.userAgent || '';
    const version = parseFirmware(ua);
    if (!version) {
      firmwareEl.textContent = 'غير مكتشف';
      stateEl.textContent = 'ليس متصفح PS4';
      noteEl.textContent = 'لم يتم العثور على بصمة متصفح PS4. افتح الصفحة من متصفح الجهاز لفحص رقم النظام محلياً.';
      return;
    }
    firmwareEl.textContent = version;
    if (version === '14.04') {
      stateEl.textContent = '14.04 / LOCKED';
      stateEl.style.color = '#d4a96b';
      noteEl.textContent = 'تم التعرف على PS4 14.04. مشغل الاستغلال مقفل لأن سلسلة عامة قابلة لإعادة التنفيذ لم تُنشر بعد.';
    } else if (compareVersions(version, '14.02') <= 0) {
      stateEl.textContent = '≤ 14.02 / CHECK UPSTREAM';
      stateEl.style.color = '#9bbd9f';
      noteEl.textContent = 'هذا الإصدار يقع ضمن نطاق الإصدارات التي لها طرق عامة منشورة، لكن التوافق الدقيق يعتمد على رقم Firmware وسلسلة الاستغلال.';
    } else {
      stateEl.textContent = 'UNVERIFIED / LOCKED';
      stateEl.style.color = '#d77f79';
      noteEl.textContent = 'لا توجد سلسلة عامة موثقة لهذا الإصدار ضمن سجل HU92PT. لن يتم تشغيل Payload.';
    }
  }

  function compareVersions(a, b) {
    const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
    for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
      const d = (pa[i] || 0) - (pb[i] || 0);
      if (d) return d;
    }
    return 0;
  }

  refreshButton.addEventListener('click', update);
  update();
}());
