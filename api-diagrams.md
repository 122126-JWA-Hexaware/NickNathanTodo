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

    API->>Logic: [Process Request]
    Logic-->>API: [Invalid Username/Password Error]
    API-->>Requester: [400 Error Response]

    Note over Requester,Storage: SCENARIO B: [User Already Exists]
    API->>Logic: [Process Request]
    Logic->>DataAccess: [Query User]
    DataAccess->>Storage: [Query]
    Storage-->>DataAccess: [Return True]
    Logic->>API: [User Exists Error]
    API-->>Requester: [400 Error Response]
    
    Note over Requester,Storage: SCENARIO C: [User Does Not Exist]
    API->>Logic: [Process Request]
    Logic->>DataAccess: [Query User]
    DataAccess->>Storage: [Query]
    Storage-->>DataAccess: [Return False]
    Logic->>DataAccess: [Save New User]
    DataAccess->>Storage: [Insert]
    Storage-->>DataAccess: [Return OK]
    Logic-->>API: [Creation Object]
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

    Requester->>API: [Login Request]

    Note over Requester,Storage: SCENARIO A: [Invalid credentials]

    API->>Logic: [Process Request]
    Logic-->>API: [Invalid Username/Password Error]
    API-->>Requester: [400 Error Response]

    Note over Requester,Storage: SCENARIO B: [User Does Not Exist]
    API->>Logic: [Process Request]
    Logic->>DataAccess: [Query User]
    DataAccess->>Storage: [Query]
    Storage-->>DataAccess: [Return False]
    Logic-->>API: [Not Found Error]
    API-->>Requester: [404 Error Response]
    
    Note over Requester,Storage: SCENARIO C: [User Does Exist]
    API->>Logic: [Process Request]
    Logic->>DataAccess: [Query User]
    DataAccess->>Storage: [Query]
    Storage-->>DataAccess: [Return True]
    Logic->>Auth: [Generate Token]
    Auth->>Logic: [Return Token]
    Logic-->>API: [Success Object]
    API-->>Requester: [200 Success Response]
```

## Todos
Get Todo List

```mermaid
sequenceDiagram
  participant Requester as Client/Requester
  participant API as API/Interface Layer
  participant Logic as Business Logic Layer
  participant DataAccess as Data Access Layer
  participant Auth as Auth Service
  participant Storage as Data Storage

  Requester->>API: [Get Request]

  Note over Requester,Storage: SCENARIO A: [User Is Not Authorized]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Unauthorized]
  Logic-->>API: [Unauthorized Error]
  API-->>Requester: [401 Error Response]

  Note over Requester,Storage: SCENARIO B: [User Has No Todos]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Find Todos]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return Null]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO C: [User Has Todos]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Find Todos]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return Todo List]
  DataAccess-->>Logic: [Todo List Object]
  Logic-->>API: [Success Object]
  API-->>Requester: [200 Success Response]
```

Create Todo
```mermaid
sequenceDiagram
  participant Requester as Client/Requester
  participant API as API/Interface Layer
  participant Logic as Business Logic Layer
  participant DataAccess as Data Access Layer
  participant Auth as Auth Service
  participant Storage as Data Storage

  Requester->>API: [Create Request]

  Note over Requester,Storage: SCENARIO A: [User Gives Invalid Input]
  API->>Logic: [Process Request]
  Logic-->>API: [Empty Title/Description Error]
  API-->>Requester: [400 Error Response]

  Note over Requester,Storage: SCENARIO B: [User Is Not Authorized]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Unauthorized]
  Logic-->>API: [Unauthorized Error]
  API-->>Requester: [401 Error Response]

  Note over Requester,Storage: SCENARIO C: [Todo Is Created]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Save Todo]
  DataAccess->>Storage: [Insert]
  Storage-->>DataAccess: [Return OK]
  Logic-->>API: [Creation Object]
  API-->>Requester: [201 Success Response]
```

Get One Todo

```mermaid
sequenceDiagram
  participant Requester as Client/Requester
  participant API as API/Interface Layer
  participant Logic as Business Logic Layer
  participant DataAccess as Data Access Layer
  participant Auth as Auth Service
  participant Storage as Data Storage

  Requester->>API: [Get Request]

  Note over Requester,Storage: SCENARIO A: [User Is Not Authorized]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Unauthorized]
  Logic-->>API: [Unauthorized Error]
  API-->>Requester: [401 Error Response]

  Note over Requester,Storage: SCENARIO B: [Todo Does Not Exist For User]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Find Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return Null]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO C: [Todo Exists For User]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Find Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return Todo]
  DataAccess-->>Logic: [Todo Object]
  Logic-->>API: [Success Object]
  API-->>Requester: [200 Success Response]
```

Edit Todo

```mermaid
sequenceDiagram
  participant Requester as Client/Requester
  participant API as API/Interface Layer
  participant Logic as Business Logic Layer
  participant DataAccess as Data Access Layer
  participant Auth as Auth Service
  participant Storage as Data Storage

  Requester->>API: [Edit Request]

  Note over Requester,Storage: SCENARIO A: [User Gives Invalid Input]
  API->>Logic: [Process Request]
  Logic-->>API: [Empty Title/Description Error]
  API-->>Requester: [400 Error Response]

  Note over Requester,Storage: SCENARIO B: [User Is Not Authorized]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Unauthorized]
  Logic-->>API: [Unauthorized Error]
  API-->>Requester: [401 Error Response]

  Note over Requester,Storage: SCENARIO C: [Todo Does Not Exist For User]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return False]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO D: [Todo Exists For User]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Update Todo]
  DataAccess->>Storage: [Update]
  Storage-->>DataAccess: [Return OK]
  Logic-->>API: [Success Object]
  API-->>Requester: [200 Success Response]
```

Delete Todo

```mermaid
sequenceDiagram
  participant Requester as Client/Requester
  participant API as API/Interface Layer
  participant Logic as Business Logic Layer
  participant DataAccess as Data Access Layer
  participant Auth as Auth Service
  participant Storage as Data Storage

  Requester->>API: [Delete Request]

  Note over Requester,Storage: SCENARIO A: [User Is Not Authorized]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Unauthorized]
  Logic-->>API: [Unauthorized Error]
  API-->>Requester: [401 Error Response]

  Note over Requester,Storage: SCENARIO B: [Todo Does Not Exist For User]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return False]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO C: [Todo Exists For User]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Delete Todo]
  DataAccess->>Storage: [Delete]
  Storage-->>DataAccess: [Return OK]
  Logic->>DataAccess: [Delete Any Subtasks]
  DataAccess->>Storage: [Delete]
  Storage-->>DataAccess: [Return OK]
  Logic-->>API: [Deletion Object]
  API-->>Requester: [204 Success Response]
```

Toggle Completion Status of Todo

```mermaid
sequenceDiagram
  participant Requester as Client/Requester
  participant API as API/Interface Layer
  participant Logic as Business Logic Layer
  participant DataAccess as Data Access Layer
  participant Auth as Auth Service
  participant Storage as Data Storage

  Requester->>API: [Toggle Request]

  Note over Requester,Storage: SCENARIO A: [User Is Not Authorized]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Unauthorized]
  Logic-->>API: [Unauthorized Error]
  API-->>Requester: [401 Error Response]

  Note over Requester,Storage: SCENARIO B: [Todo Does Not Exist For User]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return False]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO C: [Todo Exists For User]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Update Todo]
  DataAccess->>Storage: [Update]
  Storage-->>DataAccess: [Return OK]
  Logic-->>API: [Success Object]
  API-->>Requester: [200 Success Response]
```

## Subtasks
Get Subtasks

```mermaid
sequenceDiagram
  participant Requester as Client/Requester
  participant API as API/Interface Layer
  participant Logic as Business Logic Layer
  participant DataAccess as Data Access Layer
  participant Auth as Auth Service
  participant Storage as Data Storage

  Requester->>API: [Get Request]

  Note over Requester,Storage: SCENARIO A: [User Is Not Authorized]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Unauthorized]
  Logic-->>API: [Unauthorized Error]
  API-->>Requester: [401 Error Response]

  Note over Requester,Storage: SCENARIO B: [Todo Does Not Exist For User]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return False]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO C: [Todo Has No Subtasks]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Find Subtasks]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return Null]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO D: [Todo Has Subtasks]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Find Subtasks]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return Subtask List]
  DataAccess-->>Logic: [Subtask List Object]
  Logic-->>API: [Success Object]
  API-->>Requester: [200 Success Response]
```

Create Subtask

```mermaid
sequenceDiagram
  participant Requester as Client/Requester
  participant API as API/Interface Layer
  participant Logic as Business Logic Layer
  participant DataAccess as Data Access Layer
  participant Auth as Auth Service
  participant Storage as Data Storage

  Requester->>API: [Create Request]

  Note over Requester,Storage: SCENARIO A: [User Gives Invalid Input]
  API->>Logic: [Process Request]
  Logic-->>API: [Empty Title/Description Error]
  API-->>Requester: [400 Error Response]

  Note over Requester,Storage: SCENARIO B: [User Is Not Authorized]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Unauthorized]
  Logic-->>API: [Unauthorized Error]
  API-->>Requester: [401 Error Response]

  Note over Requester,Storage: SCENARIO C: [Todo Does Not Exist For User]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return False]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO D: [Subtask is Created]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Save Subtask]
  DataAccess->>Storage: [Insert]
  Storage-->>DataAccess: [Return OK]
  Logic-->>API: [Creation Object]
  API-->>Requester: [201 Success Response]
```

Get One Subtask

```mermaid
sequenceDiagram
  participant Requester as Client/Requester
  participant API as API/Interface Layer
  participant Logic as Business Logic Layer
  participant DataAccess as Data Access Layer
  participant Auth as Auth Service
  participant Storage as Data Storage

  Requester->>API: [Get Request]

  Note over Requester,Storage: SCENARIO A: [User Is Not Authorized]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Unauthorized]
  Logic-->>API: [Unauthorized Error]
  API-->>Requester: [401 Error Response]

  Note over Requester,Storage: SCENARIO B: [Todo Does Not Exist For User]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return False]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO C: [Subtask Does Not Exist]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Find Subtask]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return Null]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO C: [Subtask Exists]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Find Subtask]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return Subtask]
  DataAccess-->>Logic: [Subtask Object]
  Logic-->>API: [Success Object]
  API-->>Requester: [200 Success Response]
```

Edit Subtask

```mermaid
sequenceDiagram
  participant Requester as Client/Requester
  participant API as API/Interface Layer
  participant Logic as Business Logic Layer
  participant DataAccess as Data Access Layer
  participant Auth as Auth Service
  participant Storage as Data Storage

  Requester->>API: [Edit Request]

  Note over Requester,Storage: SCENARIO A: [User Gives Invalid Input]
  API->>Logic: [Process Request]
  Logic-->>API: [Empty Title/Description Error]
  API-->>Requester: [400 Error Response]

  Note over Requester,Storage: SCENARIO B: [User Is Not Authorized]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Unauthorized]
  Logic-->>API: [Unauthorized Error]
  API-->>Requester: [401 Error Response]

  Note over Requester,Storage: SCENARIO C: [Todo Does Not Exist For User]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return False]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO D: [Subtask Does Not Exist]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Query Subtask]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return False]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO E: [Subtask Exists]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Query Subtask]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return False]
  Logic->>DataAccess: [Update Subtask]
  DataAccess->>Storage: [Update]
  Storage-->>DataAccess: [Return OK]
  Logic-->>API: [Success Object]
  API-->>Requester: [200 Success Response]
```

Delete Subtask

```mermaid
sequenceDiagram
  participant Requester as Client/Requester
  participant API as API/Interface Layer
  participant Logic as Business Logic Layer
  participant DataAccess as Data Access Layer
  participant Auth as Auth Service
  participant Storage as Data Storage

  Requester->>API: [Delete Request]

  Note over Requester,Storage: SCENARIO A: [User Is Not Authorized]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Unauthorized]
  Logic-->>API: [Unauthorized Error]
  API-->>Requester: [401 Error Response]

  Note over Requester,Storage: SCENARIO B: [Todo Does Not Exist For User]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return False]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO C: [Subtask Does Not Exist]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Query Subtask]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return False]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO D: [Subtask Exists]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Query Subtask]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Delete Subtask]
  DataAccess->>Storage: [Delete]
  Storage-->>DataAccess: [Return OK]
  Logic-->>API: [Deletion Object]
  API-->>Requester: [204 Success Response]
```

Toggle Completion Status of Subtask

```mermaid
sequenceDiagram
  participant Requester as Client/Requester
  participant API as API/Interface Layer
  participant Logic as Business Logic Layer
  participant DataAccess as Data Access Layer
  participant Auth as Auth Service
  participant Storage as Data Storage

  Requester->>API: [Toggle Request]

  Note over Requester,Storage: SCENARIO A: [User Is Not Authorized]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Unauthorized]
  Logic-->>API: [Unauthorized Error]
  API-->>Requester: [401 Error Response]

  Note over Requester,Storage: SCENARIO B: [Todo Does Not Exist For User]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return False]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO C: [Subtask Does Not Exist]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Query Subtask]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return False]
  Logic-->>API: [Not Found Error]
  API-->>Requester: [404 Error Response]

  Note over Requester,Storage: SCENARIO D: [Subtask Exists]
  API->>Logic: [Process Request]
  Logic->>Auth: [Validate Token]
  Auth-->>Logic: [User Authorized]
  Logic->>DataAccess: [Query Todo]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Query Subtask]
  DataAccess->>Storage: [Query]
  Storage-->>DataAccess: [Return True]
  Logic->>DataAccess: [Update Subtask]
  DataAccess->>Storage: [Update]
  Storage-->>DataAccess: [Return OK]
  Logic-->>API: [Success Object]
  API-->>Requester: [200 Success Response]
```
