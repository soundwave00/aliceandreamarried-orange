(function(){
  "use strict";

  /* ---------- Line-up data ---------- */
  var lineup = [
    { time:'11:30', name:'Welcome drink', icon:'🥂' },
    { time:'12:00', name:'Cerimonia', icon:'💍' },
    { time:'13:00', name:'Aperitivo', icon:'🍸' },
    { time:'14:30', name:'Pranzo', icon:'🍝' },
    { time:'18:30', name:'Torta', icon:'🎂' },
    { time:'20:00', name:'Dance floor', icon:'🕺' },
    { time:'23:00', name:'Baci e abbracci', icon:'🫶' },
    { time:'00:00', name:"McDonald's", icon:'🍟' }
  ];
  var lineupList = document.getElementById('lineup-list');
  lineup.forEach(function(t){
    var li = document.createElement('li');
    li.className = 'lineup-item';
    li.innerHTML =
      '<span class="lineup-time">' + t.time + '</span>' +
      '<span class="lineup-name">' + t.name + '</span>' +
      '<span class="lineup-icon" aria-hidden="true">' + t.icon + '</span>';
    lineupList.appendChild(li);
  });

  /* ---------- Countdown ---------- */
  var target = new Date(2027, 5, 12, 11, 30, 0).getTime();
  var elDays = document.getElementById('cd-days');
  var elHours = document.getElementById('cd-hours');
  var elMin = document.getElementById('cd-min');
  var elSec = document.getElementById('cd-sec');

  function pad(n){ return String(n).padStart(2, '0'); }

  function tick(){
    var diff = Math.max(0, target - Date.now());
    elDays.textContent = Math.floor(diff / 86400000);
    elHours.textContent = pad(Math.floor((diff % 86400000) / 3600000));
    elMin.textContent = pad(Math.floor((diff % 3600000) / 60000));
    elSec.textContent = pad(Math.floor((diff % 60000) / 1000));
  }
  tick();
  var countdownTimer = setInterval(tick, 1000);
  window.addEventListener('beforeunload', function(){ clearInterval(countdownTimer); });

  /* ---------- Save the date (.ics) ---------- */
  document.getElementById('btn-savedate').addEventListener('click', function(){
    var ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//AliceAndrea//Matrimonio//IT',
      'BEGIN:VEVENT',
      'UID:alice-andrea-2027@matrimonio.it',
      'DTSTAMP:20260101T000000Z',
      'DTSTART:20270612T113000',
      'DTEND:20270612T230000',
      'SUMMARY:Matrimonio di Alice & Andrea',
      'LOCATION:Convento dei Neveri\\, Via Romano 17\\, 24050 Bariano BG',
      'DESCRIPTION:Una festa lunga una vita!',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    try{
      var blob = new Blob([ics], { type:'text/calendar;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'Matrimonio-Alice-Andrea.ics';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function(){ URL.revokeObjectURL(url); }, 2000);
    }catch(e){}
  });

  /* ---------- Copia IBAN ---------- */
  var ibanValue = document.getElementById('iban-value').textContent.trim();
  var copyBtn = document.getElementById('btn-copy-iban');
  var copyTimer = null;
  copyBtn.addEventListener('click', function(){
    try{
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ibanValue);
      }
    }catch(e){}
    copyBtn.textContent = '✓ Copiato!';
    clearTimeout(copyTimer);
    copyTimer = setTimeout(function(){ copyBtn.textContent = 'Copia IBAN'; }, 1600);
  });

  /* ---------- FAQ accordion ---------- */
  var faqButtons = Array.prototype.slice.call(document.querySelectorAll('.faq-q'));
  faqButtons.forEach(function(btn){
    btn.addEventListener('click', function(){
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      var willOpen = btn.getAttribute('aria-expanded') !== 'true';
      faqButtons.forEach(function(other){
        var otherPanel = document.getElementById(other.getAttribute('aria-controls'));
        other.setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-q__icon').textContent = '+';
        otherPanel.hidden = true;
      });
      if (willOpen) {
        btn.setAttribute('aria-expanded', 'true');
        btn.querySelector('.faq-q__icon').textContent = '−';
        panel.hidden = false;
      }
    });
  });
})();
