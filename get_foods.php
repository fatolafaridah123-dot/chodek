<?php
require_once __DIR__ . '/db.php';
header('Content-Type: application/json');

$stmt = $pdo->query('SELECT id, name, category, price, image FROM foods ORDER BY id DESC');
$foods = $stmt->fetchAll();
echo json_encode($foods);
?>
