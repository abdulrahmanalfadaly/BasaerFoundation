// Search box and category buttons for the question bank and the glossary.
// Markup: a [data-filter-list] whose items carry data-cat, and a [data-filter-tools] box before it.
(function () {
	var tools = document.querySelector('[data-filter-tools]');
	var list = document.querySelector('[data-filter-list]');
	if (!tools || !list) {
		return;
	}

	var input = tools.querySelector('input');
	var buttons = tools.querySelectorAll('button[data-cat]');
	var empty = document.querySelector('[data-filter-empty]');
	var items = Array.prototype.slice.call(list.children);
	var category = '';

	// Match words whatever their diacritics or hamza and taa forms.
	function plain(text) {
		return text
			.toLowerCase()
			.replace(/[\u064B-\u0670\u06D6-\u06ED\u0640]/g, '')
			.replace(/[أإآٱ]/g, 'ا')
			.replace(/ى/g, 'ي')
			.replace(/ة/g, 'ه');
	}

	var texts = items.map(function (item) {
		return plain(item.textContent);
	});

	function apply() {
		var query = plain(input.value.trim());
		var shown = 0;
		items.forEach(function (item, i) {
			var match = (!category || item.getAttribute('data-cat') === category) && texts[i].indexOf(query) !== -1;
			item.hidden = !match;
			shown += match ? 1 : 0;
		});
		empty.hidden = shown > 0;
	}

	input.addEventListener('input', apply);
	buttons.forEach(function (button) {
		button.addEventListener('click', function () {
			category = button.getAttribute('data-cat');
			buttons.forEach(function (other) {
				other.setAttribute('aria-pressed', String(other === button));
			});
			apply();
		});
	});

	// Open the question named in the address, such as doubts.html#q-evil.
	function openTarget() {
		var target = location.hash && document.getElementById(location.hash.slice(1));
		if (target && target.tagName === 'DETAILS') {
			target.open = true;
			target.scrollIntoView();
		}
	}
	window.addEventListener('hashchange', openTarget);
	openTarget();
})();
