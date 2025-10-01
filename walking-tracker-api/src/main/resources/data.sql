-- Script para inserir dados de exemplo (executado automaticamente pelo Spring Boot)
-- Este arquivo é executado apenas se spring.jpa.hibernate.ddl-auto=create ou create-drop

-- Inserir usuários de exemplo
INSERT INTO users (name, email, created_at) VALUES 
('João Silva', 'joao@email.com', NOW()),
('Maria Santos', 'maria@email.com', NOW()),
('Pedro Oliveira', 'pedro@email.com', NOW());

-- Inserir caminhadas de exemplo
INSERT INTO walks (user_id, distance, duration, start_time, notes, calories_burned, average_speed, created_at) VALUES 
(1, 5.2, 45, '2024-01-15 07:00:00', 'Caminhada matinal no parque', 260, 6.93, NOW()),
(1, 3.8, 30, '2024-01-16 18:30:00', 'Caminhada após o trabalho', 190, 7.60, NOW()),
(2, 7.5, 60, '2024-01-15 06:30:00', 'Caminhada longa no fim de semana', 375, 7.50, NOW()),
(2, 2.1, 20, '2024-01-17 19:00:00', 'Caminhada rápida', 105, 6.30, NOW()),
(3, 4.0, 35, '2024-01-16 07:15:00', 'Caminhada no bairro', 200, 6.86, NOW());