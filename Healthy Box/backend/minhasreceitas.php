<?php
session_start();
header('Content-Type: application/json');

// Verifica autenticação
if (!isset($_SESSION['usuario_id'])) {
    echo json_encode(['erro' => 'Usuário não autenticado']);
    exit;
}

require_once __DIR__ . '/../config.php';

$usuario_id = $_SESSION['usuario_id'];

try {
    $pdo = new PDO(DB_DSN, DB_USER, DB_PASS);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $acao = $_GET['acao'] ?? '';

    // 🔹 LISTAR RECEITAS
    if ($acao === 'listar') {
        $stmt = $pdo->prepare("SELECT * FROM receitas WHERE usuario_id = :usuario_id ORDER BY data_criacao DESC");
        $stmt->execute(['usuario_id' => $usuario_id]);
        $receitas = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($receitas);
        exit;
        
    }

    // 🔹 EDITAR RECEITA
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && $acao === 'editar') {
        $dados = json_decode(file_get_contents('php://input'), true);

        if (!isset($dados['id'])) {
            echo json_encode(['erro' => 'ID da receita não informado']);
            exit;
        }

        $campos = [
            'remedio', 'indicacao', 'dose', 'intervalo', 'duracao',
            'forma', 'efeitos', 'contraindicacoes', 'interacoes',
            'armazenamento', 'precaucoes', 'validade', 'anotacao'
        ];

        $set = [];
        $params = ['id' => $dados['id'], 'usuario_id' => $usuario_id];

        foreach ($campos as $campo) {
            if (isset($dados[$campo])) {
                $set[] = "$campo = :$campo";
                $params[$campo] = $dados[$campo];
            }
        }

        if (!empty($set)) {
            $sql = "UPDATE receitas SET " . implode(', ', $set) . " WHERE id = :id AND usuario_id = :usuario_id";
            $stmt = $pdo->prepare($sql);
            $stmt->execute($params);
            echo json_encode(['mensagem' => 'Receita atualizada com sucesso!']);
        } else {
            echo json_encode(['erro' => 'Nenhum campo para atualizar']);
        }

        exit;
    }

    // 🔹 EXCLUIR RECEITA (opcional)
    if ($acao === 'excluir' && isset($_GET['id'])) {
        $stmt = $pdo->prepare("DELETE FROM receitas WHERE id = :id AND usuario_id = :usuario_id");
        $stmt->execute([
            'id' => $_GET['id'],
            'usuario_id' => $usuario_id
        ]);
        echo json_encode(['mensagem' => 'Receita excluída com sucesso!']);
        exit;
    }

    // 🔸 Ação não reconhecida
    echo json_encode(['erro' => 'Ação inválida ou método não permitido']);

} catch (PDOException $e) {
    echo json_encode(['erro' => 'Erro no servidor: ' . $e->getMessage()]);
}