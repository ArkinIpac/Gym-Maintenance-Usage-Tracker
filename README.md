<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=9ACD32&height=180&section=header&text=LIME%20GYM&fontSize=55&fontColor=101010&fontAlignY=38" width="100%"/>

# Gym Equipment Maintenance Prioritization System

**An equipment management and maintenance prioritization system powered by custom data structures and algorithms.**

![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

![Project Type](https://img.shields.io/badge/Project-Academic-9ACD32?style=flat-square)
![Dataset](https://img.shields.io/badge/Dataset-5%2C000_Records-9ACD32?style=flat-square)
![Architecture](https://img.shields.io/badge/Architecture-Client_Server-9ACD32?style=flat-square)
![Security](https://img.shields.io/badge/Security-Role_Based_Access-9ACD32?style=flat-square)

**National University Clark**

CCDATRCL — Data Structures and Algorithms | ITE-201

</div>

---

## Table of Contents

- [Project Overview](#project-overview)
- [Project Objectives](#project-objectives)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Maintenance Workflow](#maintenance-workflow)
- [Data Structures and Algorithms](#data-structures-and-algorithms)
- [Application Modules](#application-modules)
- [Accounts and Access Control](#accounts-and-access-control)
- [Security Implementation](#security-implementation)
- [Database Design](#database-design)
- [Performance Benchmarking](#performance-benchmarking)
- [Project Structure](#project-structure)
- [Installation and Setup](#installation-and-setup)
- [Environment Configuration](#environment-configuration)
- [Database Fallback](#database-fallback)
- [Individual Contributions](#individual-contributions)
- [Project Contributors](#project-contributors)

---

## Project Overview

Lime Gym is a full-stack academic project developed for the Data Structures and Algorithms course at National University Clark.

The system provides gym staff with a centralized platform for registering, searching, updating, and deleting equipment, identifying damaged machines, and prioritizing maintenance operations.

Instead of relying on manual maintenance scheduling, the system uses custom data structures and algorithms to determine which equipment requires immediate attention.

Flagged equipment enters a FIFO queue before being transferred into a max-heap, where maintenance priority is calculated using equipment severity and usage count.

Completed maintenance operations are recorded in a linked-list history, while graph traversal algorithms provide navigation routes across the gym floor plan.

---

## Project Objectives

- Apply fundamental data structures and algorithms to a practical management system.
- Improve equipment organization and maintenance prioritization.
- Implement efficient searching, sorting, and equipment retrieval.
- Provide persistent data storage using MySQL.
- Implement authentication and role-based access control.
- Evaluate algorithm performance using a dataset of 5,000 equipment records.
- Provide an accessible browser-based user interface.

---

## Key Features

| Feature | Description |
|---|---|
| Equipment Management | Register, search, update, and delete gym equipment |
| Maintenance Prioritization | Identify urgent equipment using severity and usage count |
| FIFO Maintenance Queue | Organize newly flagged equipment before prioritization |
| Max-Heap Scheduling | Retrieve the highest-priority equipment for servicing |
| Maintenance History | Record completed service operations |
| Floor Plan Navigation | Generate routes using BFS and DFS |
| Search and Sorting | Compare searching and sorting algorithms |
| Database Integration | Store equipment, maintenance records, and user accounts |
| User Authentication | Protect application access through account-based sign-in |
| Role-Based Access Control | Separate administrator, staff, and member permissions |
| Performance Benchmarking | Measure algorithm execution times |
| Offline Fallback | Load equipment from CSV when MySQL is unavailable |

---

## Technology Stack

### Backend

- Java
- JDK Built-in HTTP Server
- Java Database Connectivity (JDBC)
- Custom Data Structures and Algorithms
- JSON-based API Responses

### Frontend

- HTML5
- CSS3
- JavaScript
- Fetch API

### Database and Storage

- MySQL
- MySQL Connector/J
- CSV Dataset
- Local File-Based User Repository

### Development Tools

- Visual Studio Code
- Extension Pack for Java
- MySQL Workbench
- Git
- GitHub
- Claude AI (AI-Assisted Development)

The application uses plain Java without Spring or additional application frameworks.

---

## System Architecture

The system follows a client-server architecture.

The browser communicates with the Java backend through HTTP API requests. The backend processes application operations using custom data structures and communicates with MySQL through JDBC.

```mermaid
flowchart TD
    A["Users: Admin, Staff, Member"] --> B["Web Interface: HTML, CSS, JavaScript"]
    B -->|"HTTP Requests / Fetch API"| C["Java HTTP Web Server"]
    C --> D["Authentication and Authorization"]
    D --> E["API Routes"]
    E --> F["Equipment Store"]
    E --> G["Maintenance Manager"]
    E --> H["Gym Floor Plan"]
    E --> I["User Management"]

    F --> J["Custom Data Structures"]
    G --> J
    H --> J
    I --> J

    F --> K["Database Access Layer"]
    G --> K
    I --> K

    K -->|"JDBC"| L[("MySQL Database")]
    F -.->|"Offline fallback"| M["CSV Dataset"]
    I -.->|"Offline account storage"| N["Local User Repository"]

    style A fill:#9ACD32,color:#101010
    style C fill:#9ACD32,color:#101010
    style J fill:#9ACD32,color:#101010
    style L fill:#4479A1,color:#ffffff
```

The diagram provides a conceptual overview of the application architecture.

### Application Request Flow

1. A user signs in through the browser interface.
2. The server validates the user's session and permissions.
3. The frontend sends an HTTP request using the Fetch API.
4. API routes execute the appropriate application operations.
5. Custom data structures process equipment and maintenance information.
6. Database operations are performed through JDBC when MySQL is connected.
7. The server returns a JSON response to the browser.

The web server maintains one shared `EquipmentStore` and one shared `MaintenanceManager`.

---

## Maintenance Workflow

```mermaid
flowchart LR
    A["Flag Equipment"] --> B["FIFO Queue"]
    B --> C["Calculate Priority"]
    C --> D["Max-Heap"]
    D --> E["Service Highest Priority"]
    E --> F["Maintenance History"]

    style A fill:#9ACD32,color:#101010
    style D fill:#9ACD32,color:#101010
    style F fill:#9ACD32,color:#101010
```

### Priority Calculation

The system calculates equipment maintenance priority using the following formula:

```text
Priority = (Severity × 10,000) + Usage Count
```

Equipment with a higher calculated priority is serviced before equipment with a lower priority.

The FIFO queue organizes newly flagged equipment, while the max-heap determines maintenance urgency.

Completed maintenance operations are stored in the equipment's linked-list history.

---

## Data Structures and Algorithms

### Implemented Data Structures

| Data Structure | Implementation | Purpose |
|---|---|---|
| Array | Equipment collection | Equipment storage and traversal |
| Linked List | CustomLinkedList | Maintenance history and activity records |
| Queue | CustomQueue | FIFO maintenance processing |
| Max-Heap | CustomHeap | Priority-based maintenance scheduling |
| Binary Search Tree | CustomBST | Equipment indexing and ordered operations |
| Hash Table | CustomHashTable | Equipment lookup and user management |
| Graph | CustomGraph | Gym floor plan representation |

### Implemented Algorithm Categories

| Algorithm | Application |
|---|---|
| Linear Search | Sequential equipment searching |
| Binary Search | Searching ordered equipment data |
| Sorting Algorithms | Organizing equipment records |
| Breadth-First Search (BFS) | Finding fewest-hop routes |
| Depth-First Search (DFS) | Exploring floor plan connections |
| Heap Operations | Inserting and retrieving prioritized equipment |
| BST Operations | Equipment indexing and traversal |

### Data Structure Complexity Reference

| Operation | Typical Time Complexity |
|---|---|
| Array traversal | O(n) |
| Linear search | O(n) |
| Binary search on sorted array | O(log n) |
| Hash table lookup, average case | O(1) |
| Hash table lookup, worst case | O(n) |
| Max-heap insertion | O(log n) |
| Max-heap maximum retrieval | O(1) |
| Max-heap maximum removal | O(log n) |
| BST search, average case | O(log n) |
| BST search, worst case | O(n) |
| BFS traversal | O(V + E) |
| DFS traversal | O(V + E) |

These values represent theoretical algorithm complexity under standard implementation assumptions.

Actual execution times are evaluated through the application's benchmarking module.

---

## Application Modules

| Module | Functionality | Data Structures |
|---|---|---|
| Overview | Fleet health, maintenance status, category folders, hot zones, and activity | Heap, array, hash table, linked list |
| Equipment | Register, search, edit, delete, and view service history | Array, hash table, BST, linked list |
| Maintenance | Queue, heap, and serviced equipment management | Queue, max-heap, linked list |
| Floor and Reports | Floor navigation, sorting, searching, BST, and hash buckets | Graph, BST, hash table |
| Benchmarks | Execution time measurements, charts, and Big-O comparisons | Multiple data structures |
| Users | Account creation, role changes, password resets, and account removal | Hash table, linked list |

Press **Ctrl + K** anywhere in the application to search equipment.

---

## Accounts and Access Control

All users must sign in before accessing the application dashboard.

During the first application startup, the system prompts the user to create an administrator account.

Administrators can then create and manage additional accounts through the Users module.

### User Roles

| Permission | Admin | Staff | Member |
|---|---|---|---|
| View non-administrative pages | Yes | Yes | Yes |
| Search equipment | Yes | Yes | Yes |
| Register equipment | Yes | Yes | No |
| Edit equipment | Yes | Yes | No |
| Delete equipment | Yes | No | No |
| Flag equipment | Yes | Yes | No |
| Promote equipment to heap | Yes | Yes | No |
| Service equipment | Yes | Yes | No |
| Run benchmarks | Yes | Yes | No |
| Clear heap and serviced list | Yes | No | No |
| Manage user accounts | Yes | No | No |

Authorization is enforced on the server rather than relying solely on hidden frontend controls.

---

## Security Implementation

The application implements multiple security mechanisms using plain Java.

### Password Security

- Salted PBKDF2-SHA256 password hashing.
- 120,000 hashing iterations.
- Passwords are not stored as plaintext.
- Administrators can reset user passwords.
- Strong temporary passwords can be generated.
- Accounts are stored in the MySQL `app_users` table when connected.
- Offline accounts are stored in `users.txt`, which is excluded through `.gitignore`.
- Offline accounts are copied into MySQL when the application first connects.

### Session Management

- Random session cookies.
- HttpOnly cookie protection.
- SameSite=Strict cookie policy.
- Session expiration after 30 minutes of inactivity.
- Maximum session lifetime of 8 hours.

### Login Protection

- Five failed password attempts trigger a five-minute account lockout.
- Twenty failed sign-in attempts from one address trigger a ten-minute block.
- Authentication errors do not disclose whether a username exists.

### API Security

- Server-side authentication and authorization for protected API requests.
- HTTP 401 responses for unauthenticated requests.
- HTTP 403 responses for insufficient permissions.
- X-Requested-With header requirement for state-changing requests.
- CSRF protection mechanism.
- Content Security Policy (CSP).
- Anti-framing and content-type sniffing protection.
- HTTP Strict Transport Security when behind HTTPS.
- Request body size limited to 16 KB.
- Server-side input validation.
- Database errors logged on the server.

### Browser Password Manager

Automatically populated login credentials may come from the browser's own password manager.

Lime Gym does not return stored passwords to the browser.

Saved credentials can be removed through the browser's password management settings.

### Security Scope

This application was developed as an academic project. Its security mechanisms are not a substitute for an independent security audit or production-readiness assessment.

---

## Database Design

The system uses MySQL for persistent storage of equipment, maintenance history, and user accounts.

### Database Tables

| Table | Description |
|---|---|
| equipment | Stores equipment records |
| maintenance_log | Stores completed maintenance operations |
| app_users | Stores usernames, roles, salts, and password hashes |

### Conceptual Database Relationships

```mermaid
erDiagram
    EQUIPMENT ||--o{ MAINTENANCE_LOG : has

    EQUIPMENT {
        string equipment_record
    }

    MAINTENANCE_LOG {
        string equipment_reference
        string service_details
        string serviced_by
        string service_timestamp
    }

    APP_USERS {
        string username
        string role
        string salt
        string password_hash
    }
```

The diagram represents the conceptual data model.

Refer to [schema.sql](schema.sql) for the actual database columns, constraints, and relationships.

### Database Initialization

The application automatically creates missing database tables.

If the equipment table is empty, the application imports the 5,000 equipment records from the CSV dataset.

Completed maintenance records are loaded into each equipment item's linked-list history during startup.

This initialization process also supports newly provisioned MySQL databases.

---

## Performance Benchmarking

The application includes a benchmarking module for evaluating the performance of implemented data structures and algorithms.

### Dataset

- Dataset file: `data/equipment_dataset.csv`
- Dataset size: 5,000 equipment records

### Benchmarking Coverage

- Searching operations
- Sorting operations
- Data structure operations
- Execution time comparisons
- Theoretical Big-O complexity comparisons

The benchmarking interface displays measured execution times and charts alongside theoretical complexity references.

Actual benchmark results may vary depending on hardware, runtime conditions, and dataset characteristics.

---

## Project Structure

```text
Gym-Maintenance-Usage-Tracker/
|
|-- src/
|   |-- model/
|   |   |-- Equipment
|   |   `-- MaintenanceRecord
|   |
|   |-- structures/
|   |   |-- CustomQueue
|   |   |-- CustomLinkedList
|   |   |-- CustomHeap
|   |   |-- CustomBST
|   |   |-- CustomHashTable
|   |   `-- CustomGraph
|   |
|   |-- service/
|   |   |-- EquipmentStore
|   |   |-- MaintenanceManager
|   |   `-- GymFloorPlan
|   |
|   |-- db/
|   |   |-- DatabaseConnector
|   |   |-- EquipmentDAO
|   |   |-- MaintenanceDAO
|   |   |-- UserDAO
|   |   `-- DatasetImporter
|   |
|   |-- benchmark/
|   |   `-- Benchmark
|   |
|   |-- auth/
|   |   |-- Role
|   |   |-- User
|   |   |-- UserStore
|   |   |-- UserRepository
|   |   |-- FileUserRepository
|   |   |-- PasswordHasher
|   |   |-- SessionManager
|   |   `-- LoginThrottle
|   |
|   |-- web/
|   |   |-- WebServer
|   |   |-- ApiRoutes
|   |   |-- AuthRoutes
|   |   `-- Json
|   |
|   `-- Main.java
|
|-- web/
|   |-- login.html
|   |-- index.html
|   |-- css/
|   |-- js/
|   `-- img/
|
|-- data/
|   `-- equipment_dataset.csv
|
|-- benchmarks/
|-- lib/
|-- .vscode/
|-- .gitignore
|-- schema.sql
|-- db.properties.example
`-- README.md
```

### Package Responsibilities

| Package | Responsibility |
|---|---|
| model | Equipment and maintenance record entities |
| structures | Custom data structure implementations |
| service | Equipment and maintenance business logic |
| db | Database connectivity and data access |
| benchmark | Algorithm performance evaluation |
| auth | Authentication, authorization, and session management |
| web | HTTP server, API routing, and JSON responses |

---

## Installation and Setup

### Prerequisites

- Java Development Kit (JDK)
- Visual Studio Code
- Extension Pack for Java
- MySQL Server (for persistent database storage)
- MySQL Workbench (optional)
- Git (for cloning the repository)

### Step 1: Clone the Repository

```bash
git clone https://github.com/ArkinIpac/Gym-Maintenance-Usage-Tracker.git
```

```bash
cd Gym-Maintenance-Usage-Tracker
```

Alternatively, download the repository as a ZIP file and extract it.

### Step 2: Open the Project

Open the project folder using Visual Studio Code.

Install the Extension Pack for Java if it is not already installed.

The included `.vscode/settings.json` configuration points to the project's `src`, `bin`, and `lib` directories.

### Step 3: Configure MySQL

Copy the following file:

```text
db.properties.example
```

Rename the copied file to:

```text
db.properties
```

Configure your local MySQL credentials.

The `db.properties` file is excluded through `.gitignore` to prevent accidental credential exposure.

### Step 4: Create the Database

Create an empty database using MySQL Workbench or the MySQL command line.

```sql
CREATE DATABASE IF NOT EXISTS gym_equipment_tracker;
```

Alternatively, execute the provided `schema.sql` file.

The application automatically creates missing tables and imports the equipment dataset during the first startup.

### Step 5: Run the Application

Open:

```text
src/Main.java
```

Click **Run** in Visual Studio Code.

The application starts the Java HTTP server and opens the browser.

Default application address:

```text
http://localhost:8080
```

Run the application from the project root directory so that it can locate the web files, CSV dataset, and database configuration.

### Step 6: Create an Administrator Account

During the first startup, the application prompts you to create an administrator account.

After signing in, additional staff and member accounts can be created through the Users module.

---

## Environment Configuration

The application reads configuration from environment variables first, followed by `db.properties`.

| Environment Variable | Purpose |
|---|---|
| DB_URL | MySQL JDBC connection URL |
| DB_USERNAME | Database username |
| DB_PASSWORD | Database password |
| LIMEGYM_DATA_DIR | Directory for offline user storage |
| PORT | Application HTTP server port |

### Example Database URL

```text
jdbc:mysql://localhost:3306/gym_equipment_tracker?rewriteBatchedStatements=true&connectTimeout=3000
```

### Example Configuration Values

```text
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
PORT=8080
```

The default offline user storage directory is the project folder.

The application uses port 8080 when the `PORT` environment variable is not configured.

Never commit actual database credentials to a public repository.

### Cloud Deployment Considerations

Environment-based database configuration and configurable application ports allow the application to be adapted for cloud hosting environments, including Azure App Service.

A cloud deployment would require appropriate runtime configuration, database connectivity, persistent storage, HTTPS, and secure credential management.

Potential Azure services for future deployment include:

- Azure App Service
- Azure Database for MySQL Flexible Server
- Azure Key Vault
- Azure Monitor

These services represent potential future deployment options, not currently implemented Azure infrastructure.

Cloud compatibility does not imply that the application is currently deployed on Microsoft Azure.

---

## Database Fallback

If MySQL is unavailable or the database configuration is missing, the application can still start using the CSV equipment dataset.

The sidebar displays:

```text
Offline · CSV data
```

Equipment changes made in offline mode are not persisted.

Offline user accounts are stored separately using the local file-based user repository.

---

## Individual Contributions

### Rhobe Arkin Ipac — Project Lead & System Integrator

Led the overall development of Lime Gym through an AI-assisted development approach, focusing on system requirements, component integration, functional testing, and iterative debugging.

### Key Responsibilities

- Defined system requirements and application features.
- Directed the implementation of the full-stack application.
- Integrated data structures contributed by team members.
- Guided frontend, backend, and database development.
- Performed functional testing and identified system errors.
- Conducted iterative debugging with AI assistance.
- Managed the GitHub repository and project documentation.

### AI-Assisted Development

Claude AI was used extensively for code generation, implementation assistance, and debugging across the following components:

- Java HTTP server
- HTTP API routing
- HTML, CSS, and JavaScript interfaces
- MySQL connectivity through JDBC
- User authentication and authorization
- Password hashing and security mechanisms

The development process involved defining requirements, directing AI-generated implementations, testing application functionality, identifying issues, and iteratively resolving errors with AI assistance.

These components were developed through AI-assisted implementation rather than independently written from scratch.

### Team Collaboration

Team members contributed to the implementation of individual data structures, including:

- Hash Table
- Queue
- Binary Search Tree
- Max-Heap
- Linked List

My primary contribution focused on directing development, integrating components, testing functionality, and resolving system issues through AI-assisted development.

### Practical Experience Gained

- Requirements definition
- AI-assisted application development
- System integration
- Functional testing
- Iterative debugging
- Git and GitHub repository management
- Technical documentation
- Team collaboration

---

## Project Contributors

This project was developed collaboratively by students from National University Clark as part of the Data Structures and Algorithms course.

| Team Member |
|---|
| Jay Mark Lampa |
| Krissy Gomez |
| Kahlil Mendoza |
| Rhobe Arkin Ipac |
| John Benedict Jesalva |

**Course:** CCDATRCL — Data Structures and Algorithms

**Section:** ITE-201

**Institution:** National University Clark

---

<div align="center">

### LIME GYM

**Applying Data Structures and Algorithms to Practical Equipment Management**

*Academic Project | National University Clark*

<img src="https://capsule-render.vercel.app/api?type=waving&color=9ACD32&height=100&section=footer" width="100%"/>

</div>
