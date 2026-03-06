-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Tempo de geração: 06/03/2026 às 01:55
-- Versão do servidor: 10.4.32-MariaDB
-- Versão do PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Banco de dados: `healthy_box`
--

-- --------------------------------------------------------

--
-- Estrutura para tabela `receitas`
--

CREATE TABLE `receitas` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `usuario_id` int(11) NOT NULL,
  `remedio` varchar(255) DEFAULT NULL,
  `indicacao` varchar(255) DEFAULT NULL,
  `dose` text DEFAULT NULL,
  `intervalo` varchar(100) DEFAULT NULL,
  `duracao` text DEFAULT NULL,
  `forma` text DEFAULT NULL,
  `efeitos` varchar(255) DEFAULT NULL,
  `contraindicacoes` varchar(255) DEFAULT NULL,
  `interacoes` varchar(255) DEFAULT NULL,
  `armazenamento` varchar(255) DEFAULT NULL,
  `precaucoes` varchar(255) DEFAULT NULL,
  `validade` text DEFAULT NULL,
  `anotacao` text DEFAULT NULL,
  `data_criacao` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `receitas`
--

INSERT INTO `receitas` (`id`, `usuario_id`, `remedio`, `indicacao`, `dose`, `intervalo`, `duracao`, `forma`, `efeitos`, `contraindicacoes`, `interacoes`, `armazenamento`, `precaucoes`, `validade`, `anotacao`, `data_criacao`) VALUES
(1, 1, 'Paracetamol', 'Indicado para alívio da dor leve a moderada (como dor de cabeça, dor muscular, dor nas costas, dor de dente) e para reduzir febre.', 'Adultos: geralmente 500 mg a 1000 mg por dose. Crianças: a dose é ajustada de acordo com o peso, nor', 'A cada 4 a 6 horas, conforme necessidade. Não exceder 4000 mg em 24 horas para adultos.', 'Enquanto persistirem os sintomas, geralmente por poucos dias. Se a dor ou febre persistirem por mais', 'Comprimidos, cápsulas, solução oral, gotas ou supositórios. Também disponível em formas injetáveis (', 'Raros, mas podem incluir reações alérgicas (coceira, inchaço, erupção cutânea), náusea, lesão hepática (em caso de superdosagem).', 'Pessoas com alergia ao paracetamol ou com problemas graves no fígado.', 'Pode interagir com álcool (aumentando risco de toxicidade hepática), anticoagulantes como varfarina (uso prolongado pode alterar o efeito), e outros medicamentos que contenham paracetamol (risco de overdose).', 'Conservar em local seco, fresco e ao abrigo da luz. Manter fora do alcance de crianças.', 'Evitar o uso em excesso. Usar com cuidado em pacientes com doenças hepáticas. Verificar se outros medicamentos também contêm paracetamol para evitar dose duplicada.', 'Verificar na embalagem. Não usar após a data de validade', 'Muito utilizado por ser eficaz e ter poucos efeitos colaterais quando usado corretamente. Em casos de super dosagem, pode causar danos graves ao fígado — procurar atendimento médico imediatamente.', '2025-04-29 03:00:00'),
(8, 1, 'Ibuprofeno', 'Alívio de dor leve a moderada (como dor de cabeça, dor muscular, cólica menstrual).  Redução de inflamações (artrite, tendinite).  Controle de febre.', 'Adultos: 200 mg a 400 mg a cada 4-6 horas (máximo 1.200 mg/dia sem prescrição; até 2.400 mg/dia sob orientação médica).  Crianças (6 meses+): 5-10 mg/kg por dose (a cada 6-8 horas, máximo 40 mg/kg/dia).', '4 a 6 horas (para adultos).', 'Febre/Dor aguda: Até 3 dias (febre) ou 5 dias (dor) sem orientação médica.  Inflamações: Conforme prescrição (pode ser prolongado).', 'Comprimidos, cápsulas, suspensão oral, gotas (pediátrico).', 'Comuns: Azia, náusea, dor abdominal.  Graves (raros): Sangramento gastrointestinal, insuficiência renal, reações alérgicas (urticária, inchaço).', 'Alergia a anti-inflamatórios não esteroidais (AINEs).  Úlcera gástrica ativa, insuficiência renal ou cardíaca grave.  Terceiro trimestre de gravidez.', 'Anticoagulantes (ex: Varfarina): Aumenta risco de sangramento.  Diuréticos/Anti-hipertensivos: Pode reduzir efeito.  Álcool: Eleva risco de gastrite e sangramento.', 'Temperatura ambiente (15-30°C), longe de umidade e luz direta.', 'Evitar uso prolongado sem supervisão médica.  Pacientes com asma ou histórico de alergia a AINEs devem usar com cautela.  Não usar em desidratação ou infecções graves (risco renal).', 'Verificar na embalagem (geralmente 2-3 anos após fabricação).', 'O ibuprofeno é um medicamento pertencente à classe dos anti-inflamatórios não esteroidais (AINEs), amplamente utilizado para o alívio de dores, redução de inflamações e controle da febre. Ele age inibindo a produção de prostaglandinas, substâncias químicas no organismo responsáveis pela dor, inflamação e febre.', '2025-06-23 16:49:43');

-- --------------------------------------------------------

--
-- Estrutura para tabela `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nome` varchar(50) NOT NULL,
  `email` varchar(50) NOT NULL,
  `senha` varchar(50) NOT NULL,
  `telefone` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `usuarios`
--

INSERT INTO `usuarios` (`id`, `nome`, `email`, `senha`, `telefone`) VALUES
(1, 'teste', 'teste@gmail.com', 'teste123', '(12) 34567-8910'),
(4, 'mario', 'mario@gmail.com', '12345', '(11) 11111-1111'),
(5, 'eduardo', 'eduardo@gmail.com', 'edu', '(12) 34567-8910');

--
-- Índices para tabelas despejadas
--

--
-- Índices de tabela `receitas`
--
ALTER TABLE `receitas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`);

--
-- Índices de tabela `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT para tabelas despejadas
--

--
-- AUTO_INCREMENT de tabela `receitas`
--
ALTER TABLE `receitas`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de tabela `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- Restrições para tabelas despejadas
--

--
-- Restrições para tabelas `receitas`
--
ALTER TABLE `receitas`
  ADD CONSTRAINT `receitas_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
