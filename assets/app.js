/* Renders the examples in data/examples.js. Nothing is fetched or generated. */
(function () {
  'use strict';
  var SVG = 'http://www.w3.org/2000/svg';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function svg(tag, attrs) {
    var n = document.createElementNS(SVG, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  function rect(cls, b) {
    return svg('rect', { class: cls, x: b[0], y: b[1], width: b[2] - b[0], height: b[3] - b[1] });
  }

  function photo(p) {
    var box = el('div', 'photo');
    var s = svg('svg', { viewBox: '0 0 ' + p.w + ' ' + p.h, role: 'img', 'aria-label': 'Drone photograph with the detector’s boxes' });
    s.appendChild(svg('image', { href: p.src, width: p.w, height: p.h }));
    p.strings.forEach(function (st) {
      st.shells.forEach(function (sh) { s.appendChild(rect(sh.cls, sh.box)); });
      s.appendChild(rect('s', st.box));
    });
    box.appendChild(s);
    var lg = el('div', 'legend');
    [['good', 'good'], ['broken', 'broken'], ['flashover', 'flash']].forEach(function (x) {
      var span = el('span');
      var i = el('i'); i.style.borderColor = 'var(--' + x[1] + ')';
      span.appendChild(i); span.appendChild(document.createTextNode(x[0]));
      lg.appendChild(span);
    });
    box.appendChild(lg);
    return box;
  }

  function block(label, content) {
    var b = el('div', 'block');
    b.appendChild(el('p', 'label', label));
    b.appendChild(content);
    return b;
  }

  function answer(text) {
    var p = el('p');
    text.split(/(\[\d\])/).forEach(function (part) {
      if (/^\[\d\]$/.test(part)) p.appendChild(el('span', 'cite', part));
      else p.appendChild(document.createTextNode(part));
    });
    return p;
  }

  var main = document.getElementById('examples');
  var nav = document.getElementById('nav');
  window.GRIDFM.examples.forEach(function (ex, n) {
    var card = el('article', 'example');
    card.id = 'example-' + (n + 1);
    var link = el('a', null, ex.title);
    link.href = '#' + card.id;
    nav.appendChild(link);
    card.appendChild(el('h2', null, ex.title));
    card.appendChild(photo(ex.photo));

    var right = el('div');
    right.appendChild(block('Material', el('p', 'question', ex.material)));
    right.appendChild(block('Question', el('p', 'question', ex.question)));

    var f = el('div', 'finding');
    ex.finding.forEach(function (l) { f.appendChild(el('p', null, l)); });
    right.appendChild(block('Context: finding from the photograph', f));

    var ol = el('ol', 'sources');
    ex.sources.forEach(function (s, i) {
      var li = el('li');
      li.appendChild(el('p', 'src-cite', '[' + (i + 1) + '] ' + s.citation));
      li.appendChild(el('p', 'src-text', s.text));
      ol.appendChild(li);
    });
    right.appendChild(block('Retrieved sources', ol));

    var a = el('div', 'answer');
    a.appendChild(answer(ex.answer));
    right.appendChild(block('Answer', a));
    card.appendChild(right);
    main.appendChild(card);
  });
})();
