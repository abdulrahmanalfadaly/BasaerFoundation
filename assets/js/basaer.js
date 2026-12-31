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
		// Replay the entrance of the results that stay.
		list.classList.remove('is-filtering');
		void list.offsetWidth;
		list.classList.add('is-filtering');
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

// ---------------------------------------------------------------------------
// Page motion. Entrances of whole blocks use the template's WOW; this part adds
// what WOW cannot do: word-by-word headings, lines that follow the scroll,
// drifting pictures, leaning cards and the sliders of the inner pages.
// ---------------------------------------------------------------------------
(function () {
	var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var all = function (selector, root) {
		return Array.prototype.slice.call((root || document).querySelectorAll(selector));
	};

	// Wrap each word so that it can move alone. Whole words keep Arabic letters joined.
	function wrapWords(root, inner) {
		var n = 0;
		var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
		var nodes = [];
		while (walker.nextNode()) {
			if (walker.currentNode.nodeValue.trim() && !walker.currentNode.parentNode.closest('svg')) {
				nodes.push(walker.currentNode);
			}
		}
		nodes.forEach(function (node) {
			var piece = document.createDocumentFragment();
			node.nodeValue.split(/([ \n\t]+)/).forEach(function (part) {
				if (!part.trim()) {
					piece.appendChild(document.createTextNode(part ? ' ' : ''));
					return;
				}
				var word = document.createElement('span');
				word.className = inner ? 'w' : 'q';
				word.style.setProperty('--n', Math.min(n++, 60));
				if (inner) {
					var moving = document.createElement('span');
					moving.textContent = part;
					word.appendChild(moving);
				} else {
					word.textContent = part;
				}
				piece.appendChild(word);
			});
			node.parentNode.replaceChild(piece, node);
		});
	}
	if (!calm) {
		all('[data-split]').forEach(function (el) { wrapWords(el, true); });
		all('[data-words]').forEach(function (el) { all('p', el).forEach(function (p) { wrapWords(p, false); }); });
	}

	var watched = all('[data-split], [data-words], [data-io]');
	if ('IntersectionObserver' in window && !calm) {
		var seen = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add('in');
					seen.unobserve(entry.target);
				}
			});
		}, { rootMargin: '0px 0px -12% 0px' });
		watched.forEach(function (el) { seen.observe(el); });
	} else {
		watched.forEach(function (el) { el.classList.add('in'); });
	}

	// Scroll-linked parts: timelines fill, pictures drift, the reading bar grows.
	var lines = all('[data-progress]');
	var drifts = calm ? [] : all('[data-drift]');
	var bar = document.querySelector('.bsr-readbar i');
	var text = document.querySelector('.is-article-body');
	var marks = all('.bsr-toc a').map(function (a) {
		return { link: a, target: document.getElementById(a.getAttribute('href').slice(1)) };
	}).filter(function (m) { return m.target; });
	var clamp = function (x) { return Math.max(0, Math.min(1, x)); };
	var waiting = false;

	function follow() {
		waiting = false;
		var h = window.innerHeight;
		lines.forEach(function (el) {
			var r = el.getBoundingClientRect();
			el.style.setProperty('--p', calm ? 1 : clamp((h * 0.72 - r.top) / r.height).toFixed(4));
		});
		drifts.forEach(function (el) {
			var r = el.parentNode.getBoundingClientRect();
			if (r.bottom > -200 && r.top < h + 200) {
				var middle = (r.top + r.height / 2 - h / 2) / (h / 2 + r.height / 2);
				el.style.transform = 'translate3d(0,' + (middle * el.getAttribute('data-drift')).toFixed(1) + 'px,0)';
			}
		});
		if (bar && text) {
			var t = text.getBoundingClientRect();
			bar.style.setProperty('--p', clamp((h * 0.5 - t.top) / t.height).toFixed(4));
			var now = null;
			marks.forEach(function (m) { if (m.target.getBoundingClientRect().top < h * 0.4) { now = m; } });
			marks.forEach(function (m) { m.link.classList.toggle('is-now', m === now); });
		}
	}
	function ask() {
		if (!waiting) {
			waiting = true;
			window.requestAnimationFrame(follow);
		}
	}
	window.addEventListener('scroll', ask, { passive: true });
	window.addEventListener('resize', ask);
	window.addEventListener('load', ask);
	follow();

	// Cards lean towards the pointer.
	if (!calm && window.matchMedia('(hover: hover)').matches) {
		all('.bsr-tilt').forEach(function (card) {
			card.addEventListener('pointermove', function (e) {
				var r = card.getBoundingClientRect();
				card.classList.add('is-tilting');
				card.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 9).toFixed(2) + 'deg');
				card.style.setProperty('--rx', ((0.5 - (e.clientY - r.top) / r.height) * 9).toFixed(2) + 'deg');
			});
			card.addEventListener('pointerleave', function () { card.classList.remove('is-tilting'); });
		});
	}

	if (window.Swiper) {
		all('.bsr-slider').forEach(function (box) {
			new Swiper(box.querySelector('.swiper'), {
				slidesPerView: 1,
				spaceBetween: 28,
				speed: 700,
				autoplay: calm ? false : { delay: 4500, disableOnInteraction: true, pauseOnMouseEnter: true },
				navigation: { nextEl: box.querySelector('.bsr-next'), prevEl: box.querySelector('.bsr-prev') },
				pagination: { el: box.querySelector('.bsr-dots'), clickable: true },
				breakpoints: { 640: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }
			});
		});
	}

	// Bring the current page into view in the section menu.
	var current = document.querySelector('.bsr-subnav a[aria-current]');
	if (current) {
		var strip = current.closest('ul');
		strip.scrollLeft += current.getBoundingClientRect().left + current.offsetWidth / 2 - strip.getBoundingClientRect().left - strip.clientWidth / 2;
	}
})();

// ---------------------------------------------------------------------------
// Footer: the current year, and the newsletter box. The site has no mailing
// service yet, so the box prepares the visitor's request as an email to Basaer.
// ---------------------------------------------------------------------------
(function () {
	Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
		el.textContent = Math.max(2026, new Date().getFullYear());
	});

	var form = document.querySelector('.bsr-news-form');
	if (!form) {
		return;
	}
	var note = document.createElement('p');
	note.className = 'bsr-form-note';
	note.setAttribute('role', 'status');
	note.hidden = true;
	form.appendChild(note);
	form.addEventListener('submit', function (e) {
		e.preventDefault();
		var email = form.querySelector('input[type="email"]').value.trim();
		window.location.href = 'mailto:basaerfoundation.org@gmail.com?subject=' + encodeURIComponent('الاشتراك في أخبار بصائر') +
			'&body=' + encodeURIComponent('أرغب في تلقي أخبار بصائر على هذا البريد: ' + email);
		note.textContent = 'فتحنا لك رسالة جاهزة في تطبيق البريد. أرسلها لنضيفك إلى قائمة الأخبار، وإن لم تظهر فراسلنا على basaerfoundation.org@gmail.com.';
		note.hidden = false;
	});
})();

// ---------------------------------------------------------------------------
// Menus from the keyboard: Escape closes them, and focus follows the side menu.
// ---------------------------------------------------------------------------
(function () {
	var area = document.querySelector('.offcanvas__area');
	var open = document.querySelector('.offcanvas-open-btn');
	var close = document.querySelector('.offcanvas-close-btn');
	if (area && open && close) {
		open.addEventListener('click', function () {
			setTimeout(function () { close.focus(); }, 350);
		});
		close.addEventListener('click', function () { open.focus(); });
	}
	Array.prototype.forEach.call(document.querySelectorAll('.tp-main-menu-mobile .dropdown-toggle-btn'), function (button) {
		button.type = 'button';
		button.setAttribute('aria-label', 'عرض روابط ' + button.parentNode.textContent.trim());
	});
	document.addEventListener('keydown', function (e) {
		if (e.key !== 'Escape') {
			return;
		}
		if (area && area.classList.contains('offcanvas-opened')) {
			close.click();
			return;
		}
		var item = document.activeElement.closest('.main-menu > nav > ul > li.has-dropdown');
		if (item) {
			item.classList.add('is-shut');
			item.querySelector('a').focus();
		}
	});
	Array.prototype.forEach.call(document.querySelectorAll('.main-menu > nav > ul > li.has-dropdown'), function (item) {
		item.addEventListener('focusout', function (e) {
			if (!item.contains(e.relatedTarget)) {
				item.classList.remove('is-shut');
			}
		});
	});
})();

// ---------------------------------------------------------------------------
// Clips that open in a player over the page. Without it, the link opens the file.
// ---------------------------------------------------------------------------
(function () {
	var clips = document.querySelectorAll('.bsr-clip');
	if (!clips.length || !window.HTMLDialogElement) {
		return;
	}
	var player = document.createElement('dialog');
	player.className = 'bsr-player';
	player.innerHTML = '<button type="button" aria-label="إغلاق"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button><video controls playsinline></video>';
	document.body.appendChild(player);
	var video = player.querySelector('video');
	player.querySelector('button').addEventListener('click', function () { player.close(); });
	player.addEventListener('click', function (e) {
		if (e.target === player) {
			player.close();
		}
	});
	player.addEventListener('close', function () {
		video.pause();
		video.removeAttribute('src');
		video.load();
	});
	Array.prototype.forEach.call(clips, function (clip) {
		clip.addEventListener('click', function (e) {
			e.preventDefault();
			player.setAttribute('aria-label', clip.querySelector('.bsr-vd-t').textContent);
			video.poster = clip.querySelector('img').src;
			video.src = clip.href;
			player.showModal();
			var started = video.play();
			if (started) {
				started.catch(function () {});
			}
		});
	});
})();
