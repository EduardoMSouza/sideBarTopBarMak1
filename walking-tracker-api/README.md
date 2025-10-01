# Walking Tracker API

Uma API REST desenvolvida em Spring Boot para registrar e acompanhar caminhadas de usuários, com persistência em banco MySQL.

## 🚀 Funcionalidades

- **Gerenciamento de Usuários**
  - Criar, listar, atualizar e remover usuários
  - Buscar usuários por ID, email ou nome
  - Validação de dados e emails únicos

- **Registro de Caminhadas**
  - Registrar caminhadas com distância, duração e observações
  - Cálculo automático de velocidade média e calorias queimadas
  - Associação de caminhadas aos usuários

- **Estatísticas e Relatórios**
  - Estatísticas gerais por usuário (distância total, tempo total, médias)
  - Estatísticas mensais
  - Filtros por período e distância mínima

## 🛠️ Tecnologias Utilizadas

- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **MySQL 8.0**
- **H2 Database** (para desenvolvimento)
- **Maven**
- **Bean Validation**

## 📋 Pré-requisitos

- Java 17 ou superior
- Maven 3.6 ou superior
- MySQL 8.0 (para produção) ou usar H2 para desenvolvimento

## 🔧 Configuração e Instalação

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd walking-tracker-api
```

### 2. Configuração do Banco de Dados

#### Opção A: MySQL (Produção)
1. Instale e configure o MySQL
2. Crie um banco de dados chamado `walking_tracker` (ou deixe o Spring criar automaticamente)
3. Configure as credenciais no arquivo `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/walking_tracker?createDatabaseIfNotExist=true
spring.datasource.username=seu_usuario
spring.datasource.password=sua_senha
```

#### Opção B: H2 (Desenvolvimento)
Para usar o banco H2 em memória, execute a aplicação com o perfil `dev`:

```bash
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

### 3. Executar a aplicação

```bash
# Compilar o projeto
mvn clean compile

# Executar a aplicação
mvn spring-boot:run

# Ou executar com perfil específico
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

A aplicação estará disponível em: `http://localhost:8080`

### 4. Acessar o Console H2 (apenas no perfil dev)
- URL: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:walking_tracker`
- Username: `sa`
- Password: (deixar em branco)

## 📚 Documentação da API

### Endpoints de Usuários

#### Criar Usuário
```http
POST /api/users
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@email.com"
}
```

#### Listar Todos os Usuários
```http
GET /api/users
```

#### Buscar Usuário por ID
```http
GET /api/users/{id}
```

#### Buscar Usuário por Email
```http
GET /api/users/email/{email}
```

#### Atualizar Usuário
```http
PUT /api/users/{id}
Content-Type: application/json

{
  "name": "João Silva Santos",
  "email": "joao.santos@email.com"
}
```

#### Remover Usuário
```http
DELETE /api/users/{id}
```

#### Buscar Usuário por Nome
```http
GET /api/users/search?name=João
```

### Endpoints de Caminhadas

#### Registrar Caminhada
```http
POST /api/walks/user/{userId}
Content-Type: application/json

{
  "distance": 5.2,
  "duration": 45,
  "startTime": "2024-01-15T07:00:00",
  "notes": "Caminhada matinal no parque",
  "caloriesBurned": 260
}
```

#### Listar Caminhadas do Usuário
```http
GET /api/walks/user/{userId}
```

#### Buscar Caminhada por ID
```http
GET /api/walks/{id}
```

#### Buscar Caminhadas por Período
```http
GET /api/walks/user/{userId}/period?startDate=2024-01-01T00:00:00&endDate=2024-01-31T23:59:59
```

#### Buscar Caminhadas por Distância Mínima
```http
GET /api/walks/user/{userId}/distance?minDistance=5.0
```

#### Atualizar Caminhada
```http
PUT /api/walks/{id}
Content-Type: application/json

{
  "distance": 6.0,
  "duration": 50,
  "startTime": "2024-01-15T07:00:00",
  "notes": "Caminhada matinal no parque - atualizada"
}
```

#### Remover Caminhada
```http
DELETE /api/walks/{id}
```

#### Obter Estatísticas do Usuário
```http
GET /api/walks/user/{userId}/stats
```

Resposta:
```json
{
  "totalDistance": 15.5,
  "totalDurationMinutes": 120,
  "totalDurationHours": 2.0,
  "totalWalks": 3,
  "averageDistance": 5.17,
  "averageDuration": 40
}
```

#### Obter Estatísticas Mensais
```http
GET /api/walks/user/{userId}/stats/monthly
```

## 🗄️ Estrutura do Banco de Dados

### Tabela: users
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | BIGINT (PK) | ID único do usuário |
| name | VARCHAR(100) | Nome do usuário |
| email | VARCHAR(150) | Email único do usuário |
| created_at | DATETIME | Data de criação |
| updated_at | DATETIME | Data da última atualização |

### Tabela: walks
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | BIGINT (PK) | ID único da caminhada |
| user_id | BIGINT (FK) | ID do usuário |
| distance | DECIMAL(8,2) | Distância em quilômetros |
| duration | INT | Duração em minutos |
| start_time | DATETIME | Horário de início |
| end_time | DATETIME | Horário de término |
| notes | VARCHAR(500) | Observações opcionais |
| calories_burned | INT | Calorias queimadas |
| average_speed | DECIMAL(5,2) | Velocidade média em km/h |
| created_at | DATETIME | Data de criação |
| updated_at | DATETIME | Data da última atualização |

## 🧪 Testando a API

### Exemplos com cURL

#### Criar um usuário:
```bash
curl -X POST http://localhost:8080/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Maria Silva",
    "email": "maria@email.com"
  }'
```

#### Registrar uma caminhada:
```bash
curl -X POST http://localhost:8080/api/walks/user/1 \
  -H "Content-Type: application/json" \
  -d '{
    "distance": 3.5,
    "duration": 30,
    "startTime": "2024-01-20T08:00:00",
    "notes": "Caminhada no parque"
  }'
```

#### Obter estatísticas:
```bash
curl http://localhost:8080/api/walks/user/1/stats
```

## 🔍 Logs e Monitoramento

A aplicação está configurada com logs detalhados para facilitar o desenvolvimento e debugging:

- Logs da aplicação: nível DEBUG
- Logs do Spring Web: nível DEBUG  
- Logs do Hibernate SQL: nível DEBUG
- Logs dos parâmetros SQL: nível TRACE

## 🚀 Deploy e Produção

### Gerar JAR executável:
```bash
mvn clean package
```

### Executar JAR:
```bash
java -jar target/walking-tracker-api-0.0.1-SNAPSHOT.jar
```

### Executar com perfil específico:
```bash
java -jar target/walking-tracker-api-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
```

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para dúvidas ou suporte, entre em contato através do email: seu-email@exemplo.com

---

**Desenvolvido com ❤️ usando Spring Boot**