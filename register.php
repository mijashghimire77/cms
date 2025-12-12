<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = $_POST['name'];
    $email = $_POST['email'];
    $phone = $_POST['phone'];
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);
    $user_type = $_POST['user_type'];
    $is_hidden = isset($_POST['is_hidden']) ? 1 : 0;

    try {
        $stmt = $pdo->prepare("INSERT INTO users (name, email, phone, password, user_type, is_hidden) 
                              VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$name, $email, $phone, $password, $user_type, $is_hidden]);
        
        if ($user_type === 'volunteer') {
            $user_id = $pdo->lastInsertId();
            $stmt = $pdo->prepare("INSERT INTO volunteers (user_id) VALUES (?)");
            $stmt->execute([$user_id]);
        }
        
        header("Location: ../pages/login.html?registered=true");
        exit();
    } catch(PDOException $e) {
        echo "Error: " . $e->getMessage();
    }
}
?>