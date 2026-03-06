<?php
session_start();

if (!isset($_SESSION['usuario_id'])) {
    die('Usuário não autenticado.');
}

$usuario_id = $_SESSION['usuario_id'];

require_once __DIR__ . '/../config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $remedio = $_POST['remedio'] ?? '';
    $indicacao = $_POST['indicacao'] ?? '';
    $dose = $_POST['dose'] ?? '';
    $intervalo = $_POST['intervalo'] ?? '';
    $duracao = $_POST['duracao'] ?? '';
    $forma = $_POST['forma'] ?? '';
    $efeitos = $_POST['efeitos'] ?? '';
    $contraindicacoes = $_POST['contraindicacoes'] ?? '';
    $interacoes = $_POST['interacoes'] ?? '';
    $armazenamento = $_POST['armazenamento'] ?? '';
    $precaucoes = $_POST['precaucoes'] ?? '';
    $validade = $_POST['validade'] ?? '';
    $anotacao = $_POST['anotacao'] ?? '';

    try {
        $pdo = new PDO(DB_DSN, DB_USER, DB_PASS);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        $stmt = $pdo->prepare("
            INSERT INTO receitas (
                usuario_id, remedio, indicacao, dose, intervalo, duracao,
                forma, efeitos, contraindicacoes, interacoes, armazenamento,
                precaucoes, validade, anotacao, data_criacao
            ) VALUES (
                :usuario_id, :remedio, :indicacao, :dose, :intervalo, :duracao,
                :forma, :efeitos, :contraindicacoes, :interacoes, :armazenamento,
                :precaucoes, :validade, :anotacao, NOW()
            )
        ");

        $stmt->execute([
            'usuario_id' => $usuario_id,
            'remedio' => $remedio,
            'indicacao' => $indicacao,
            'dose' => $dose,
            'intervalo' => $intervalo,
            'duracao' => $duracao,
            'forma' => $forma,
            'efeitos' => $efeitos,
            'contraindicacoes' => $contraindicacoes,
            'interacoes' => $interacoes,
            'armazenamento' => $armazenamento,
            'precaucoes' => $precaucoes,
            'validade' => $validade,
            'anotacao' => $anotacao
        ]);

        echo 'Dados salvos com sucesso!';
    } catch (PDOException $e) {
        die('Erro ao salvar: ' . $e->getMessage());
    }
} else {
    echo 'Requisição inválida.';
}