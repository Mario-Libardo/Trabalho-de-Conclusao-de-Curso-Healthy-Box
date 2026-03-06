<?php
session_start();
require_once __DIR__ . '/../config.php'; // Ajuste o caminho conforme sua estrutura

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Receber dados do formulário
    $nome = trim($_POST['user'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $senha = $_POST['password'] ?? '';
    $telefone = trim($_POST['telefone'] ?? '');

    // Validação simples
    if (empty($nome) || empty($email) || empty($senha) || empty($telefone)) {
        die('Por favor, preencha todos os campos.');

    }

    // Validação email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        die('Email inválido.');

    }

    try {
        $pdo = new PDO(DB_DSN, DB_USER, DB_PASS);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        // Verificar se email já existe
        $stmt = $pdo->prepare("SELECT id FROM usuarios WHERE email = :email");
        $stmt->execute(['email' => $email]);
        if ($stmt->fetch()) {
            die('Este email já está cadastrado.');

        }

        // Inserir usuário novo
        $stmt = $pdo->prepare("INSERT INTO usuarios (nome, email, senha, telefone) VALUES (:nome, :email, :senha, :telefone)");
        $stmt->execute([
            'nome' => $nome,
            'email' => $email,
            'senha' => $senha,
            'telefone' => $telefone,
        ]);

        header('Location: ../html/index.html');


    } catch (PDOException $e) {
        die('Erro ao cadastrar: ' . $e->getMessage());
    }

} else {
    echo 'Método inválido.';
}
