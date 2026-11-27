<?php
// api/util.php – shared helper for JSON responses
require_once __DIR__ . '/../config.php';

function jsonResponse($data, $status = 200) {
    http_response_code($status);
    header('Content-Type: application/json');
    header('Access‑Control‑Allow‑Origin: *');
    echo json_encode($data);
    exit;
}
?>