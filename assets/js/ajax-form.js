$(function() {

	// Get the form.
	var form = $('#contact-form');

	// Get the messages div.
	var formMessages = $('.ajax-response');

	// The message element is hidden in the page until there is something to say.
	function showMessage(text, ok) {
		formMessages
			.toggleClass('success text-success', ok)
			.toggleClass('error text-danger', !ok)
			.text(text)
			.show();
	}

	// When the message could not be sent, offer the same words by email or WhatsApp.
	function offerDirect() {
		var value = function (name) { return $.trim($(form).find('[name="' + name + '"]').val() || ''); };
		var body = value('message') + '\n\n' + value('name') + '\n' + value('email');
		var links = $('<span class="bsr-fallback"></span>');
		$('<a>أرسلها بالبريد</a>')
			.attr('href', 'mailto:basaerfoundation.org@gmail.com?subject=' + encodeURIComponent(value('subject')) + '&body=' + encodeURIComponent(body))
			.appendTo(links);
		$('<a target="_blank" rel="noopener">أرسلها عبر واتساب</a>')
			.attr('href', 'https://wa.me/447403616120?text=' + encodeURIComponent(value('subject') + '\n\n' + body))
			.appendTo(links);
		formMessages.append(links);
	}

	// Set up an event listener for the contact form.
	$(form).submit(function(e) {
		// Stop the browser from submitting the form.
		e.preventDefault();

		// Serialize the form data.
		var formData = $(form).serialize();

		// One click sends one message, and the visitor sees that it is on its way.
		var button = $(form).find('[type="submit"]').prop('disabled', true);
		showMessage('جارٍ الإرسال...', true);

		// Submit the form using AJAX.
		$.ajax({
			type: 'POST',
			url: $(form).attr('action'),
			data: formData
		})
		.always(function() {
			button.prop('disabled', false);
		})
		.done(function(response) {
			showMessage(response, true);

			// Clear the form.
			$('#contact-form input,#contact-form textarea').val('');
		})
		.fail(function(data) {
			var text = $.trim(data.responseText || '');

			// The server may answer with its own HTML error page, which is not for visitors.
			if (text === '' || text.charAt(0) === '<') {
				text = 'تعذّر إرسال الرسالة من الموقع الآن. رسالتك محفوظة في النموذج، ويمكنك إرسالها بإحدى الطريقتين:';
			}
			showMessage(text, false);
			// 400 means that a field needs correcting, so the form itself still works.
			if (data.status !== 400) {
				offerDirect();
			}
		});
	});

});
