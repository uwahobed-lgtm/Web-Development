<?php
/**
 * Worknova Consults Ltd — Contact Form Handler
 * Validates and sends contact form submissions to codedfx1@gmail.com.
 * Compatible with standard cPanel / shared hosting (PHP mail()).
 */

header('Content-Type: application/json; charset=utf-8');

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

$recipient = 'codedfx1@gmail.com';

/** Strip anything that could be used for email header injection. */
function clean_field($value) {
    $value = trim($value);
    $value = str_replace(["\r", "\n", "%0a", "%0d"], '', $value);
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

// Honeypot spam trap — bots fill hidden fields, humans never see them.
if (!empty($_POST['website'])) {
    // Silently pretend success so bots don't learn the trap failed.
    echo json_encode(['success' => true, 'message' => 'Thank you! Your message has been sent.']);
    exit;
}

$name    = isset($_POST['name']) ? clean_field($_POST['name']) : '';
$company = isset($_POST['company']) ? clean_field($_POST['company']) : '';
$email   = isset($_POST['email']) ? trim($_POST['email']) : '';
$phone   = isset($_POST['phone']) ? clean_field($_POST['phone']) : '';
$service = isset($_POST['service']) ? clean_field($_POST['service']) : '';
$budget  = isset($_POST['budget']) ? clean_field($_POST['budget']) : '';
$message = isset($_POST['message']) ? trim($_POST['message']) : '';

$errors = [];

if ($name === '' || mb_strlen($name) < 2) {
    $errors[] = 'Please enter a valid name.';
}
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Please enter a valid email address.';
}
if ($phone === '' || !preg_match('/^[0-9+\-\s]{7,20}$/', $phone)) {
    $errors[] = 'Please enter a valid phone number.';
}
if ($service === '') {
    $errors[] = 'Please select a service.';
}
if ($message === '' || mb_strlen($message) < 10) {
    $errors[] = 'Please provide a few more details about your project.';
}

if (!empty($errors)) {
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit;
}

$email_clean = filter_var($email, FILTER_SANITIZE_EMAIL);
$message_clean = htmlspecialchars(trim($message), ENT_QUOTES, 'UTF-8');

$subject = 'New Website Inquiry from ' . $name . ' — Worknova Consults';

$body = "You have received a new contact form submission from the Worknova Consults website.\r\n\r\n";
$body .= "Name: {$name}\r\n";
$body .= "Company: " . ($company !== '' ? $company : 'N/A') . "\r\n";
$body .= "Email: {$email_clean}\r\n";
$body .= "Phone: {$phone}\r\n";
$body .= "Service Required: {$service}\r\n";
$body .= "Budget: " . ($budget !== '' ? $budget : 'Not specified') . "\r\n";
$body .= "\r\nMessage:\r\n{$message_clean}\r\n";

// Headers use a fixed From address on the sending domain; Reply-To is the visitor's email.
$headers = [];
$headers[] = 'From: Worknova Consults Website <no-reply@worknovaconsults.com>';
$headers[] = 'Reply-To: ' . $email_clean;
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
$headers[] = 'X-Mailer: PHP/' . phpversion();

$sent = @mail($recipient, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode(['success' => true, 'message' => "Thank you, {$name}! Your message has been sent successfully. We'll be in touch within 24 hours."]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Sorry, something went wrong while sending your message. Please email us directly at codedfx1@gmail.com.']);
}
