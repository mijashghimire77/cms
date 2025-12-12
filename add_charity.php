<?php
require_once 'config.php';

header('Content-Type: application/json');

try {
    $stmt = $pdo->query("SELECT * FROM charities ORDER BY created_at DESC");
    $charities = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($charities);
} catch(PDOException $e) {
    echo json_encode(['error' => $e->getMessage()]);
}
?>