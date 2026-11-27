<?php
require_once __DIR__ . '/../../util.php';

$stmt = $pdo->query('SELECT o.id, o.customer_name, f.name AS food_name, o.amount, o.status FROM orders o LEFT JOIN foods f ON o.food_id = f.id');
$orders = $stmt->fetchAll();
jsonResponse(['data' => $orders]);
?>
