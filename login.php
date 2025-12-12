<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = $_POST['email'];
    $password = $_POST['password'];
    $user_type = $_POST['user_type'];

    try {
        $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ? AND user_type = ?");
        $stmt->execute([$email, $user_type]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($user && password_verify($password, $user['password'])) {
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['user_name'] = $user['name'];
            $_SESSION['user_type'] = $user['user_type'];
            $_SESSION['is_verified'] = $user['is_verified'];
            
            // Redirect based on user type
            if ($user_type === 'admin') {
                header("Location: ../pages/admin.html");
            } else {
                header("Location: ../pages/dashboard.html");
            }
            exit();
        } else {
            header("Location: ../pages/login.html?error=invalid");
            exit();
        }
    } catch(PDOException $e) {
        echo "Error: " . $e->getMessage();
    }
}
?>