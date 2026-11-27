<?php
require_once __DIR__ . '/util.php';

// GET all foods
$stmt = $pdo->query('SELECT * FROM foods');
$foods = $stmt->fetchAll();
jsonResponse(['data' => $foods]);
?>
