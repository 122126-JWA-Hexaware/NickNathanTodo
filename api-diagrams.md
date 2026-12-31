# API Diagrams

## Authentication

Create User
```mermaid
sequenceDiagram
    participant Requester as Client/Requester
    participant API as API/Interface Layer
    participant Logic as Business Logic Layer
    participant DataAccess as Data Access Layer
    participant Storage as Data Storage

    Requester->>API: [Create Request]

    Note over Requester,Storage: SCENARIO A: [Invalid credentials]

    API->>Logic: [Process Creation]
    Logic-->>API: [Invalid Username/Password]
    API-->>Requester: [400 Error Response]

    Note over Requester,Storage: SCENARIO B: [User Already Exists]
    API->>Logic: [Process Creation]
    Logic->>DataAccess: [Check Existence]
    DataAccess->>Storage: [Query]
    Storage-->>DataAccess: [Result (Found)]
    Logic->>API: [Conflict/Error Signal]
    API-->>Requester: [400 Error Response]
    
    Note over Requester,Storage: SCENARIO C: [User Does Not Exist]
    API->>Logic: [Process Creation]
    Logic->>DataAccess: [Check Existence]
    DataAccess->>Storage: [Query]
    Storage-->>DataAccess: [Result (Not Found)]
    Logic->>DataAccess: [Persist New User]
    DataAccess->>Storage: [Insert/Write]
    Storage-->>DataAccess: [New Resource Object]
    DataAccess-->>Logic: [Resource Object]
    Logic-->>API: [Success Data/Object]
    API-->>Requester: [201 Success Response]
```

Log In
```mermaid
sequenceDiagram
    participant Requester as Client/Requester
    participant API as API/Interface Layer
    participant Logic as Business Logic Layer
    participant DataAccess as Data Access Layer
    participant Auth as Auth Service
    participant Storage as Data Storage

    Requester->>API: [Create Request]

    Note over Requester,Storage: SCENARIO A: [Invalid credentials]

    API->>Logic: [Process Creation]
    Logic-->>API: [Invalid Username/Password]
    API-->>Requester: [400 Error Response]

    Note over Requester,Storage: SCENARIO B: [User Does Not Exist]
    API->>Logic: [Process Creation]
    Logic->>DataAccess: [Check Existence]
    DataAccess->>Storage: [Query]
    Storage-->>DataAccess: [Result (Not Found)]
    Logic-->>API: [Return Error/Fail]
    API-->>Requester: [400 Error Response]
    
    Note over Requester,Storage: SCENARIO C: [User Does Exist]
    API->>Logic: [Process Creation]
    Logic->>DataAccess: [Check Existence]
    DataAccess->>Storage: [Query]
    Storage-->>DataAccess: [Result (Found)]
    Logic->>Auth: [Generate Token]
    Auth->>Logic: [Return Token]
    Logic-->>API: [Success Data/Object]
    API-->>Requester: [200 Success Response]
```
