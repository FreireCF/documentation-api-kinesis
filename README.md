# Kinesis API — Documentação Web

Documentação técnica completa da Kinesis API, gerada com HTML5, CSS3 e JavaScript puro.

## Estrutura

```
docs/
├── index.html              # Página inicial
├── css/
│   └── style.css           # Estilos (dark/light mode, sidebar, badges)
├── js/
│   └── main.js             # JavaScript (tema, busca, acordeão, Mermaid)
├── assets/                 # Imagens e recursos estáticos
├── pages/
│   ├── entities.html       # Entidades JPA (User, Club, ClubMember, Event)
│   ├── dtos.html           # DTOs de request e response
│   ├── controllers.html    # Endpoints REST com exemplos
│   ├── services.html       # Regras de negócio por Service
│   ├── repositories.html   # Interfaces JPA e query methods
│   ├── security.html       # JWT, OAuth2, SecurityConfig, CORS
│   ├── exceptions.html     # GlobalExceptionHandler, ApiError
│   ├── config.html         # application.properties, env vars, HikariCP
│   ├── database.html       # Schema PostgreSQL, ER diagram
│   ├── diagrams.html       # Diagramas Mermaid (arquitetura, classes, sequência)
│   ├── models.html         # Exemplos JSON de request e response
│   ├── flow.html           # Fluxos da aplicação
│   └── faq.html            # FAQ e observações técnicas
└── diagrams/               # Diagramas adicionais (reservado)
```

## Como visualizar

Abra o arquivo `docs/index.html` diretamente no navegador ou sirva com qualquer servidor HTTP estático.

Exemplo com Python:
```bash
cd docs
python3 -m http.server 3000
# Acesse: http://localhost:3000
```

## Stack documentada

- **Spring Boot** 3.5.3 + Java 21
- **Supabase Auth** (JWT ES256 / JWKS)
- **PostgreSQL** via Supabase
- **Spring Security** OAuth2 Resource Server
- **HikariCP** (pool-size=5)
- **Deploy**: Railway PaaS
