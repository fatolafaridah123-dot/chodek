<?php
require_once __DIR__ . '/../../util.php';

// Expect POST JSON: {name, category, price, image}
$input = json_decode(file_get_contents('php://input'), true);
if (!isset($input['name'], $input['price'])) {
    jsonResponse(['error' => 'Missing required fields'], 400);
}

$stmt = $pdo->prepare('INSERT INTO foods (name, category, price, image) VALUES (:name, :category, :price, :image)');
$stmt->execute([
    ':name' => $input['name'],
    ':category' => $input['category'] ?? null,
    ':price' => $input['price'],
    ':image' => $input['image'] ?? null
]);

$newId = $pdo->lastInsertId();
jsonResponse(['success' => true, 'id' => $newId]);
?>
