<?php
// Contact form handler. Replies with a short Arabic message that ajax-form.js shows under the form.

header('Content-Type: text/plain; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(403);
    exit('طلب غير صالح.');
}

// Where contact messages are delivered.
$recipient = 'basaerfoundation.org@gmail.com';

// The message is sent from the site's own domain so mail providers accept it.
// Replies go to the visitor through Reply-To.
$from = 'no-reply@basaerfoundation.org';

function field($key)
{
    return isset($_POST[$key]) && is_string($_POST[$key]) ? trim($_POST[$key]) : '';
}

// Anything used in a mail header must stay on one line.
function one_line($value)
{
    return trim(preg_replace('/[\r\n\0]+/', ' ', $value));
}

function encode_header($value)
{
    return '=?UTF-8?B?' . base64_encode($value) . '?=';
}

$name    = one_line(field('name'));
$email   = one_line(field('email'));
$subject = one_line(field('subject'));
$message = field('message');

if ($name === '' || $subject === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    exit('يرجى تعبئة جميع الحقول وكتابة بريد إلكتروني صحيح.');
}

$body = "الاسم: $name\nالبريد الإلكتروني: $email\nالموضوع: $subject\n\n$message\n";

$headers = implode("\r\n", [
    'From: ' . encode_header('موقع بصائر') . " <$from>",
    "Reply-To: $email",
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
]);

if (@mail($recipient, encode_header("رسالة من الموقع: $subject"), chunk_split(base64_encode($body)), $headers)) {
    exit('شكرًا لك، تم إرسال رسالتك بنجاح.');
}

http_response_code(500);
echo 'تعذّر إرسال الرسالة. حاول مرة أخرى أو راسلنا عبر واتساب.';
