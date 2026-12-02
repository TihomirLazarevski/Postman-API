
<div align="center">

# 🚀 Postman Enterprise API Framework

### Enterprise API Automation & Quality Engineering

**Automate API validation. Detect regressions. Deliver reliable services.**

![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge)
![Postman](https://img.shields.io/badge/Postman-API_Testing-FF6C37?style=for-the-badge&logo=postman&logoColor=white)
![Newman](https://img.shields.io/badge/Newman-CLI-orange?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-22+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

![Scenarios](https://img.shields.io/badge/API_Scenarios-17-blue?style=flat-square)
![Executions](https://img.shields.io/badge/Planned_Requests-51-orange?style=flat-square)
![Assertions](https://img.shields.io/badge/Planned_Assertions-174-blueviolet?style=flat-square)
![Unit Tests](https://img.shields.io/badge/Unit_Tests-6_Passed-success?style=flat-square)
![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub_Actions-blue?style=flat-square&logo=githubactions)
![Reporting](https://img.shields.io/badge/Reporting-HTML%20%7C%20JSON%20%7C%20JUnit-success?style=flat-square)

**Designed and developed by Tihomir Lazarevski**

</div>

---

## 📖 Overview

**Postman Enterprise API Framework** is an API quality engineering project designed to demonstrate professional REST API testing, automated validation, data-driven execution, authentication testing and continuous integration.

The framework combines Postman collections, Newman CLI, JavaScript assertions and a controlled local commerce API to provide a reproducible API automation environment.

It demonstrates how automated API testing can be integrated into modern software development workflows to improve reliability, detect regressions and validate application behavior before deployment.

### Project Objectives

- Automate functional REST API testing.
- Validate API contracts and response structures.
- Verify authentication and authorization behavior.
- Implement reusable data-driven test scenarios.
- Validate positive and negative business workflows.
- Detect API regressions.
- Generate actionable test execution reports.
- Integrate API automation into CI/CD pipelines.
- Provide a reproducible environment without external API dependencies.

---

## 📑 Table of Contents

- [Core Features](#-core-features)
- [Test Coverage](#-test-coverage)
- [System Architecture](#-system-architecture)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Running Automated Tests](#-running-automated-tests)
- [Postman Desktop Integration](#-postman-desktop-integration)
- [Data-Driven Testing](#-data-driven-testing)
- [Authentication and Authorization](#-authentication-and-authorization)
- [API Validation Strategy](#-api-validation-strategy)
- [Reporting](#-reporting)
- [Quality Validation](#-quality-validation)
- [CI/CD Integration](#-cicd-integration)
- [Enterprise Use Cases](#-enterprise-use-cases)
- [Security and Limitations](#-security-and-limitations)
- [Documentation](#-documentation)
- [Roadmap](#-roadmap)
- [Author](#-author)

---

## 🚀 Core Features

| Feature | Description |
|---|---|
| Postman Collection v2.1 | Structured and reusable API test collection |
| Newman CLI | Automated command-line execution |
| Local REST API | Controlled synthetic commerce environment |
| Authentication Testing | Positive and negative login validation |
| Dynamic Token Correlation | Automatic extraction and reuse of authentication tokens |
| Bearer Token Validation | Protected resource access validation |
| Authorization Testing | Missing and invalid token scenarios |
| JSON Schema Validation | API response contract verification |
| Data-Driven Testing | Multiple iterations using external JSON test data |
| Dynamic Variables | Reusable environment and collection variables |
| Positive Testing | Validation of expected application behavior |
| Negative Testing | Invalid requests and error handling |
| Business Logic Testing | Commerce API workflow validation |
| Response Time Assertions | Basic API latency acceptance checks |
| HTML Reporting | Detailed Newman HTML Extra reports |
| JSON Reporting | Machine-readable execution results |
| JUnit Reporting | CI-compatible test execution reports |
| Automated Lifecycle | Automatic startup and shutdown of the demo API |
| CI/CD Configuration | GitHub Actions integration |
| Unit Testing | Node.js automated test coverage |

---

## 🧪 Test Coverage

The framework contains 17 API request scenarios covering multiple quality engineering dimensions.

| Testing Area | Coverage |
|---|---|
| Health Checks | Application availability |
| Authentication | Valid and invalid login requests |
| Token Validation | Authentication token handling |
| Product Catalog | Product response validation |
| Product Search | Data-driven search scenarios |
| Authorization | Protected resource access |
| Order Validation | Synthetic commerce business rules |
| Negative Testing | Invalid requests and unsupported routes |
| Contract Testing | JSON Schema validation |
| Response Validation | HTTP status, content type and response body |
| Latency Validation | Illustrative response time thresholds |

### Execution Scope

| Metric | Value |
|---|---:|
| Postman request scenarios | 17 |
| Data-driven iterations | 3 |
| Planned request executions | 51 |
| Planned assertions | 174 |
| Node.js unit tests | 6 |
| Report formats | 3 |

Actual execution counts and pass rates are recorded in the generated Newman reports.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[QA Engineer / CI Pipeline] --> B[Postman Collection]

    C[Environment Variables] --> B
    D[JSON Test Data] --> B

    B --> E[Newman Execution Engine]
    E --> F[Local Commerce REST API]

    F --> G[Authentication]
    F --> H[Product Catalog]
    F --> I[Product Search]
    F --> J[Order Validation]

    E --> K[JavaScript Assertions]

    K --> L[HTTP Status Validation]
    K --> M[JSON Schema Validation]
    K --> N[Business Logic Validation]
    K --> O[Response Time Validation]

    K --> P[Test Results]

    P --> Q[HTML Report]
    P --> R[JSON Report]
    P --> S[JUnit Report]

    P --> T[CI/CD Quality Decision]
```

### Architectural Principles

- Separation of test execution and application logic.
- Reusable collections and environment configuration.
- Deterministic synthetic test data.
- Automated test environment lifecycle.
- Repeatable execution.
- Machine-readable reporting.
- Continuous integration readiness.
- Minimal external infrastructure requirements.

---

## 🔄 Automated Execution Lifecycle

```mermaid
sequenceDiagram
    participant Q as QA Engineer
    participant R as Node.js Runner
    participant A as Local REST API
    participant N as Newman
    participant P as Reports

    Q->>R: npm test
    R->>A: Start local API
    R->>N: Execute Postman collection

    loop Data-driven iterations
        N->>A: Send API requests
        A-->>N: Return API responses
        N->>N: Validate assertions
    end

    N->>P: Generate HTML, JSON and JUnit
    N-->>R: Return execution status
    R->>A: Stop local API
    R-->>Q: Return exit code
```

The automated runner manages the local API lifecycle, allowing the entire framework to be executed using a single command.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Postman | API collection development |
| Newman | Automated collection execution |
| Node.js | Runtime and test orchestration |
| JavaScript | Test assertions and application logic |
| JSON | Collections, configuration and test data |
| JSON Schema | API contract validation |
| REST / HTTP | API communication |
| HTML Extra Reporter | Visual test execution reports |
| JUnit XML | CI-compatible reporting |
| Node.js Test Runner | Automated unit testing |
| GitHub Actions | Continuous integration |
| Mermaid | Architecture documentation |
| Git | Source control |

---

## 📁 Project Structure

```text
Postman-API/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── collections/
│   └── enterprise.postman_collection.json
│
├── environments/
│   └── local.postman_environment.json
│
├── data/
│   └── search.json
│
├── demo-api/
│   └── server.js
│
├── scripts/
│   └── run.js
│
├── tests/
│   └── api.test.js
│
├── docs/
│   └── TEST-STRATEGY.md
│
├── reports/                    # Generated locally
├── .gitignore
├── package-lock.json
├── package.json
└── README.md
```

### Component Responsibilities

| Component | Responsibility |
|---|---|
| `collections/` | API requests and automated assertions |
| `environments/` | Environment-specific configuration |
| `data/` | External data-driven test inputs |
| `demo-api/` | Synthetic REST API implementation |
| `scripts/` | Automated execution orchestration |
| `tests/` | Framework unit tests |
| `docs/` | Technical documentation |
| `reports/` | Generated execution artifacts |

---

## ⚙️ Installation

### Prerequisites

| Requirement | Recommended Version |
|---|---|
| Node.js | 22 or newer |
| npm | Compatible with Node.js |
| Git | Latest supported version |
| Postman Desktop | Optional |
| Operating System | Windows or Linux |

### Clone the Repository

```bash
git clone https://github.com/TihomirLazarevski/Postman-API.git

cd Postman-API
```

### Verify Node.js Installation

```bash
node --version

npm --version
```

### Install Dependencies

```bash
npm ci
```

Alternatively:

```bash
npm install
```

On Windows, if PowerShell restricts npm script execution, use:

```powershell
npm.cmd ci
```

No additional database, Docker container or external API account is required for the included demonstration.

---

## ▶️ Running Automated Tests

### Execute Unit Tests

```bash
npm run test:unit
```

Windows PowerShell:

```powershell
npm.cmd run test:unit
```

### Execute the Complete API Framework

```bash
npm test
```

Windows PowerShell:

```powershell
npm.cmd test
```

The automated runner performs the following operations:

1. Starts the local demonstration API.
2. Loads the Postman collection.
3. Loads environment configuration.
4. Loads external JSON test data.
5. Executes the configured test iterations.
6. Evaluates automated assertions.
7. Generates execution reports.
8. Stops the local API.
9. Returns the execution status.

### Local API Environment

```text
http://127.0.0.1:8766
```

### Available npm Commands

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm ci` | Install dependencies from the lockfile |
| `npm run test:unit` | Execute Node.js unit tests |
| `npm test` | Execute the complete Newman framework |
| `npm start` | Start the demonstration API manually |

A nonzero exit code indicates an execution or assertion failure.

---

## 🖥️ Postman Desktop Integration

The project supports both automated CLI execution and interactive testing through Postman Desktop.

### Step 1   Install Postman

Download Postman from the official website:

https://www.postman.com/downloads/

### Step 2   Import the Collection

Import:

```text
collections/enterprise.postman_collection.json
```

### Step 3   Import the Environment

Import:

```text
environments/local.postman_environment.json
```

Select the **Local demo** environment.

### Step 4   Start the Local API

```bash
npm start
```

### Step 5   Configure Collection Runner

Open the imported collection and select the Collection Runner.

Load the following data file:

```text
data/search.json
```

### Step 6   Execute the Collection

Run the collection and inspect:

- Request execution results.
- Assertion results.
- HTTP responses.
- Response times.
- Environment variables.
- Authentication token handling.
- Failed request details.

Stop the manually started API before executing the automated `npm test` command.

---

## 📊 Data-Driven Testing

The framework separates test data from request definitions using an external JSON file.

```mermaid
flowchart LR
    A[JSON Test Data] --> B[Newman Runner]

    B --> C[Iteration 1]
    B --> D[Iteration 2]
    B --> E[Iteration 3]

    C --> F[API Requests and Assertions]
    D --> F
    E --> F

    F --> G[Consolidated Test Results]
```

### Benefits

- Reusable test scenarios.
- Reduced test duplication.
- Improved input coverage.
- Simplified test maintenance.
- Repeatable regression testing.
- Separation of test logic and test data.

The included configuration executes three data iterations against the same collection, resulting in 51 planned request executions.

Additional test datasets can be introduced by extending the external JSON file.

---

## 🔐 Authentication and Authorization

The framework demonstrates authentication testing and dynamic token correlation using a synthetic local API.

```mermaid
sequenceDiagram
    participant N as Newman
    participant A as Local API

    N->>A: Submit valid demo credentials
    A-->>N: Return authentication token

    N->>N: Store token in variable

    N->>A: Request protected resource
    A-->>N: Authorized response

    N->>A: Request without valid token
    A-->>N: Authorization error

    N->>N: Validate expected behavior
```

### Authentication Coverage

- Valid demo credentials.
- Invalid login credentials.
- Authentication response validation.
- Dynamic token extraction.
- Bearer token reuse.
- Missing authentication tokens.
- Invalid authentication tokens.
- Protected resource validation.

Authentication credentials and tokens included in the demonstration are synthetic and must not be reused in production systems.

---

## 🎯 API Validation Strategy

The framework combines several complementary API testing techniques.

### HTTP Status Validation

Illustrative Postman assertion:

```javascript
pm.test("HTTP status is 200", function () {
    pm.response.to.have.status(200);
});
```

### Response Content Type Validation

```javascript
pm.test("Response contains JSON content", function () {
    pm.expect(
        pm.response.headers.get("Content-Type")
    ).to.include("application/json");
});
```

### Response Time Validation

```javascript
pm.test("Response time is below 2000 ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});
```

### JSON Schema Validation

```javascript
const schema = {
    type: "object",
    required: ["id", "name"],
    properties: {
        id: { type: "integer" },
        name: { type: "string" }
    }
};

pm.test("Response matches expected schema", function () {
    pm.response.to.have.jsonSchema(schema);
});
```

These examples illustrate the testing techniques used by the framework. The collection file contains the actual executable assertions and endpoint-specific schemas.

### Validation Dimensions

| Dimension | Objective |
|---|---|
| Functional | Verify expected API behavior |
| Structural | Validate response contracts |
| Authentication | Verify credential handling |
| Authorization | Validate protected resource access |
| Negative | Verify invalid request handling |
| Business Logic | Validate commerce rules |
| Responsiveness | Detect unexpectedly slow responses |
| Regression | Identify changes in expected behavior |

The two-second response time threshold is an illustrative local acceptance criterion, not a production performance SLA.

---

## 📋 Reporting

The framework supports three complementary reporting formats.

| Format | Purpose |
|---|---|
| HTML | Human-readable test execution dashboard |
| JSON | Structured execution data |
| JUnit XML | CI/CD integration and test result processing |

### HTML Extra Report

The HTML reporter provides a visual overview of collection execution, including:

- Total requests.
- Total assertions.
- Successful and failed tests.
- Request execution details.
- Response times.
- Iteration results.
- Failure diagnostics.

### Report Storage

Execution reports are saved in timestamped directories under:

```text
reports/
```

### Open the Latest Report on Windows

```powershell
$latest = Get-ChildItem .\reports -Directory |
    Sort-Object LastWriteTime -Descending |
    Select-Object -First 1

Start-Process (Join-Path $latest.FullName "index.html")
```

### Reporting Architecture

```mermaid
flowchart LR
    A[Newman Execution] --> B[Test Results]

    B --> C[HTML Extra Report]
    B --> D[JSON Report]
    B --> E[JUnit XML]

    C --> F[QA Engineers]
    D --> G[Automated Analysis]
    E --> H[CI/CD Systems]
```

Generated reports are excluded from source control.

Reports may contain request and response information. Review them before sharing outside the test environment.

---

## ✅ Quality Validation

### Framework Validation Summary

| Component | Result |
|---|---|
| Node.js Unit Tests | 6/6 Passed |
| Postman Collection | 17 Request Scenarios |
| Data-Driven Configuration | 3 Iterations |
| Planned Request Executions | 51 |
| Planned Assertions | 174 |
| Local Demo API | Implemented |
| Automated Newman Runner | Implemented |
| HTML Reporting | Configured |
| JSON Reporting | Configured |
| JUnit Reporting | Configured |
| GitHub Actions | Configured |

The framework has passed its six Node.js unit tests during initial development.

Local execution has also been reported successful on Windows. Detailed Newman execution counts and pass rates should be obtained from the generated reports.

### Quality Engineering Principles

- Repeatable automated execution.
- Independent local test environment.
- Positive and negative coverage.
- Explicit response assertions.
- Structured test data.
- Actionable failure reporting.
- Automated execution status.
- Version-controlled test assets.

---

## 🔁 CI/CD Integration

The repository includes a GitHub Actions workflow configuration for automated framework execution.

[View GitHub Actions](https://github.com/TihomirLazarevski/Postman-API/actions)

### Continuous Testing Workflow

```mermaid
flowchart TD
    A[Push / Pull Request] --> B[GitHub Actions]
    B --> C[Configure Node.js]
    C --> D[Install Dependencies]
    D --> E[Execute Unit Tests]
    E --> F[Execute Newman Collection]
    F --> G[Generate Reports]
    G --> H{Execution Successful?}

    H -->|Yes| I[Quality Gate Passed]
    H -->|No| J[Quality Gate Failed]
```

### CI/CD Benefits

- Early detection of API regressions.
- Automated validation of repository changes.
- Consistent execution across development environments.
- Reduced manual regression testing effort.
- Faster feedback for development teams.
- Integration of API quality checks into delivery workflows.

Hosted CI execution should be verified before the workflow is used as a mandatory release gate.

---

## 🏢 Enterprise Use Cases

The framework demonstrates testing approaches applicable to multiple industries.

| Industry | API Testing Application |
|---|---|
| E-commerce | Product, search and order API validation |
| Banking | Transaction and service contract validation |
| FinTech | Authentication and business rule testing |
| SaaS | REST API regression testing |
| Telecommunications | Service integration validation |
| Healthcare | API response and contract verification |
| Microservices | Service-level functional testing |
| Enterprise Platforms | Automated release validation |
| Software Development | Continuous API quality engineering |

### Business Value

A structured API automation framework can help organizations:

- Reduce repetitive manual testing.
- Identify defects earlier in development.
- Improve API contract consistency.
- Increase regression testing coverage.
- Reduce release-related risks.
- Improve collaboration between QA and development teams.
- Establish repeatable quality acceptance criteria.

This repository is a portfolio-quality reference implementation that can be adapted to authorized client environments.

---

## 🛡️ Security and Limitations

### Responsible Testing

- The included API runs locally on the loopback interface.
- No external production systems are targeted by default.
- Authentication credentials are synthetic.
- No real payment information is processed.
- No external API subscription is required.
- Test reports should be reviewed before publication.
- Real credentials must never be committed to source control.
- External API testing requires explicit authorization.

### Current Limitations

- The commerce API is synthetic and stateless.
- Persistent database integration is not included.
- Real payment processing is not implemented.
- Authentication is designed for demonstration purposes.
- Authorization scenarios do not constitute a comprehensive security audit.
- Full OAuth 2.0 and OpenID Connect flows are not included.
- Distributed load testing is not included.
- Hosted CI results require separate verification.
- Response time assertions do not replace dedicated performance testing.
- The project does not provide formal security or compliance certification.

---

## 📚 Documentation

| Resource | Description |
|---|---|
| [Test Strategy](docs/TEST-STRATEGY.md) | API testing approach and coverage |
| [Postman Collection](collections/enterprise.postman_collection.json) | Executable API scenarios |
| [Environment Configuration](environments/local.postman_environment.json) | Local environment variables |
| [Test Data](data/search.json) | Data-driven execution inputs |
| [Demo API](demo-api/server.js) | Synthetic commerce REST API |
| [Execution Runner](scripts/run.js) | Automated execution orchestration |
| [Unit Tests](tests/) | Framework validation |
| [CI/CD Configuration](.github/workflows/) | GitHub Actions workflow |

---

## 🗺️ Roadmap

### Version 1.0.0   API Automation Foundation

- [x] Postman Collection v2.1
- [x] Newman CLI integration
- [x] Local synthetic commerce API
- [x] 17 API request scenarios
- [x] Data-driven testing
- [x] Dynamic token correlation
- [x] Authentication validation
- [x] Authorization validation
- [x] JSON Schema validation
- [x] Positive and negative testing
- [x] Business logic assertions
- [x] Response time assertions
- [x] HTML reporting configuration
- [x] JSON reporting configuration
- [x] JUnit reporting configuration
- [x] Automated API lifecycle
- [x] Node.js unit testing
- [x] GitHub Actions configuration
- [x] Technical documentation

### Future Development

- [ ] OpenAPI specification integration
- [ ] Automated API contract generation
- [ ] OAuth 2.0 authentication workflows
- [ ] Role-based access control test matrix
- [ ] Multi-environment execution
- [ ] Docker-based test infrastructure
- [ ] PostgreSQL-backed demo API
- [ ] Advanced API security scenarios
- [ ] Consumer-driven contract testing
- [ ] Parallel collection execution
- [ ] Historical regression analytics
- [ ] GitHub Pages reporting dashboard
- [ ] Automated release quality gates

---

## 🤝 Contributing

Technical feedback, improvements and contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Implement the proposed changes.
4. Execute unit tests.
5. Execute the Newman collection.
6. Review generated reports.
7. Submit a pull request.

For defects and feature suggestions, use the repository's [Issues](https://github.com/TihomirLazarevski/Postman-API/issues) section.

---

## 👨‍💻 Author

<div align="center">

### Tihomir Lazarevski

**QA Engineer | QA Automation Specialist | API Quality Engineering | Cybersecurity Enthusiast**

Focused on building reliable, scalable and maintainable software quality engineering solutions through automated testing, API validation, performance engineering and security testing.

![QA](https://img.shields.io/badge/Quality-Assurance-blue?style=flat-square)
![Automation](https://img.shields.io/badge/Test-Automation-success?style=flat-square)
![API](https://img.shields.io/badge/API-Engineering-orange?style=flat-square)
![Security](https://img.shields.io/badge/API-Security-red?style=flat-square)
![AI](https://img.shields.io/badge/AI-Quality_Engineering-blueviolet?style=flat-square)

[![GitHub](https://img.shields.io/badge/GitHub-TihomirLazarevski-181717?style=for-the-badge&logo=github)](https://github.com/TihomirLazarevski)

[![Email](https://img.shields.io/badge/Email-Contact_Me-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:tihecot@gmail.com)

</div>

---

<div align="center">

### Quality is not just a process. It is an engineering mindset.

**Built in Bitola, Macedonia  Designed for the world.**

⭐ If you find this project useful, consider giving it a star.

**Postman Enterprise API Framework © 2026 Tihomir Lazarevski**

</div>
