<?php
require_once __DIR__ . '/../../util.php';

// Expect POST JSON: {id, name?, category?, price?, image?}
$input = json_decode(file_get_contents('php://input'), true);
if (!isset($input['id'])) {
    jsonResponse(['error' => 'Missing id'], 400);
}
$fields = [];
$params = [];
if (isset($input['name'])) { $fields[] = 'name = :name'; $params[':name'] = $input['name']; }
if (array_key_exists('category', $input)) { $fields[] = 'category = :category'; $params[':category'] = $input['category']; }
if (isset($input['price'])) { $fields[] = 'price = :price'; $params[':price'] = $input['price']; }
if (array_key_exists('image', $input)) { $fields[] = 'image = :image'; $params[':image'] = $input['image']; }

if (empty($fields)) {
    jsonResponse(['error' => 'No fields to update'], 400);
}

$params[':id'] = $input['id'];
$sql = 'UPDATE foods SET ' . implode(', ', $fields) . ' WHERE id = :id';
$stmt = $pdo->prepare($sql);
$stmt->execute($params);
jsonResponse(['success' => true]);
?>
