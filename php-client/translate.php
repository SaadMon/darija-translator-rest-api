<?php

$url = "http://localhost:8080/Translation_war_exploded/api/Translator/translate";

// The text you want to translate (you can also pass it as a command line argument later)
$text = "Hello, how are you?";

$payload = json_encode(["text" => $text]);

$ch = curl_init($url);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Basic " . base64_encode("test:test")
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpCode !== 200) {
    echo "Error: HTTP $httpCode\n";
    echo $response . "\n";
    exit(1);
}

$data = json_decode($response, true);
echo "Translation: " . ($data["translation"] ?? $data["result"] ?? $response) . "\n";