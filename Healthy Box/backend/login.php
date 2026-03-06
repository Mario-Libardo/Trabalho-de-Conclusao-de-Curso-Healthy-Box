<?php
session_start();
require_once __DIR__ . '/../config.php';  // Arquivo onde você coloca a conexão com banco

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Recebe os dados do formulário
    $email = $_POST['email'] ?? '';
    $senha = $_POST['senha'] ?? '';

    if (empty($email) || empty($senha)) {
        die('Por favor, preencha email e senha.');
    }

    // Conectar ao banco (exemplo com PDO)
    try {
        $pdo = new PDO(DB_DSN, DB_USER, DB_PASS);  // definir no config.php
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        // Buscar usuário pelo email
        $stmt = $pdo->prepare("SELECT id, nome, senha FROM usuarios WHERE email = :email LIMIT 1");
        $stmt->execute(['email' => $email]);
        $usuario = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($usuario) {
            // Verifica se a senha no banco parece ser um hash (começa com '$2y$' para bcrypt)
            if (strpos($usuario['senha'], '$2y$') === 0) {
                // Senha hasheada - usar password_verify
                if (password_verify($senha, $usuario['senha'])) {
                    // Login ok, criar sessão
                    $_SESSION['usuario_id'] = $usuario['id'];
                    $_SESSION['usuario_nome'] = $usuario['nome'];

                    header('Location: ../html/menu.html');
                    exit;
                } else {
                    header('Location: ../html/index.html');
                    ;
                }
            } else {
                // Senha em texto puro 
                if ($senha === $usuario['senha']) {
                    // Login ok, criar sessão
                    $_SESSION['usuario_id'] = $usuario['id'];
                    $_SESSION['usuario_nome'] = $usuario['nome'];

                    header('Location: ../html/menu.html');
                    exit;
                } else {
                    header('Location: ../html/index.html');
                }
            }
        } else {
            header('Location: ../html/index.html');

        }
    } catch (PDOException $e) {
        echo 'Erro ao conectar ao banco: ' . $e->getMessage();
    }
} else {
    echo 'Método inválido.';
}