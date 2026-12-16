(function () {
  var input        = document.getElementById('searchInput');
  var form         = document.getElementById('searchForm');
  var resultsHead  = document.getElementById('resultsHead');
  var resultsName  = document.getElementById('resultsName');
  var notFound     = document.getElementById('notFound');
  var cardsBlocks  = document.querySelectorAll('.cards');
  var categoryTags = document.querySelectorAll('.tags button[data-category]');

  var categories = {
    atmospheric: { label: 'Атмосферно', term: 'атмосферное', roots: ['атмосфер'] },
    cozy:        { label: 'Уютное',     term: 'уютное',      roots: ['уютн'] },
    scary:       { label: 'Пугающее',   term: 'пугающее',    roots: ['пугающ'] },
    newyear:     { label: 'Новогоднее', term: 'новогоднее',  roots: ['новогодн'] }
  };

  function normalize(value) {
    return value.trim().toLowerCase().replace(/ё/g, 'е');
  }

  function setActiveTag(id) {
    var i;
    for (i = 0; i < categoryTags.length; i++) {
      var tag = categoryTags[i];
      if (tag.getAttribute('data-category') === id) {
        tag.classList.add('active');
      } else {
        tag.classList.remove('active');
      }
    }
  }

  function showCategory(id) {
    var i;
    for (i = 0; i < cardsBlocks.length; i++) {
      if (cardsBlocks[i].getAttribute('data-category') === id) {
        cardsBlocks[i].classList.add('show');
      } else {
        cardsBlocks[i].classList.remove('show');
      }
    }
    resultsName.textContent = categories[id].label;
    resultsHead.classList.add('show');
    notFound.classList.remove('show');
    setActiveTag(id);
  }

  function hideCards() {
    var i;
    for (i = 0; i < cardsBlocks.length; i++) {
      cardsBlocks[i].classList.remove('show');
    }
    resultsHead.classList.remove('show');
    notFound.classList.add('show');
    setActiveTag(null);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = normalize(input.value);
    var id;

    for (id in categories) {
      if (categories.hasOwnProperty(id)) {
        for (var i = 0; i < categories[id].roots.length; i++) {
          if (q.indexOf(categories[id].roots[i]) !== -1) {
            showCategory(id);
            return;
          }
        }
      }
    }

    hideCards();
  });

  Array.prototype.forEach.call(categoryTags, function (tag) {
    tag.addEventListener('click', function () {
      var id = tag.getAttribute('data-category');
      input.value = categories[id].term;
      showCategory(id);
    });
  });

  var deadLinks = document.querySelectorAll('.menu a.dead, .header-link.no-action, .tags button:not([data-category])');
  Array.prototype.forEach.call(deadLinks, function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      el.classList.toggle('active');
    });
  });
})();
