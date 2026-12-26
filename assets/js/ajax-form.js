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

	// Set up an event listener for the contact form.
	$(form).submit(function(e) {
		// Stop the browser from submitting the form.
		e.preventDefault();

		// Serialize the form data.
		var formData = $(form).serialize();

		// Submit the form using AJAX.
		$.ajax({
			type: 'POST',
			url: $(form).attr('action'),
			data: formData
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
				text = 'تعذّر إرسال الرسالة. حاول مرة أخرى أو راسلنا عبر واتساب.';
			}
			showMessage(text, false);
		});
	});

});
