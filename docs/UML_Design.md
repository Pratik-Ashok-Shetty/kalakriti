# KalaKriti System Design - UML Models

## 1. Use Case Diagram
```mermaid
usecaseDiagram
    actor "User" as U
    actor "Artist" as A
    actor "Customer" as C
    actor "Admin" as Ad

    U <|-- A
    U <|-- C

    package "KalaKriti System" {
        usecase "Register/Login" as UC1
        usecase "Manage Profile" as UC2
        usecase "Upload Artwork" as UC3
        usecase "View Dashboard" as UC4
        usecase "Search Artworks" as UC5
        usecase "Purchase Artwork" as UC6
        usecase "Chat/Message" as UC7
        usecase "Manage Users/Content" as UC8
    }

    U --> UC1
    U --> UC2
    U --> UC5
    U --> UC7

    A --> UC3
    A --> UC4

    C --> UC6

    Ad --> UC8
```

## 2. Class Diagram
```mermaid
classDiagram
    class User {
        +String userId
        +String username
        +String email
        +String passwordHash
        +String role
        +login()
        +register()
        +updateProfile()
    }

    class Artist {
        +String bio
        +List~Artwork~ portfolio
        +uploadArtwork()
        +viewSales()
    }

    class Customer {
        +List~Order~ orderHistory
        +purchaseArtwork()
    }

    class Artwork {
        +String artworkId
        +String title
        +String description
        +Number price
        +String imageUrl
        +String category
        +Artist artist
        +updateDetails()
    }

    class Transaction {
        +String transactionId
        +Date date
        +Number amount
        +String status
        +Customer buyer
        +Artwork artwork
        +processPayment()
    }

    User <|-- Artist
    User <|-- Customer
    Artist "1" --> "*" Artwork : creates
    Customer "1" --> "*" Transaction : initiates
    Transaction "1" --> "1" Artwork : involves
```

## 3. Sequence Diagram (Purchase Flow)
```mermaid
sequenceDiagram
    participant Customer
    participant Frontend
    participant Backend
    participant Database

    Customer->>Frontend: Click "Buy Now"
    Frontend->>Backend: POST /api/transactions/create
    Backend->>Database: Validate Artwork Availability
    Database-->>Backend: Available
    Backend->>Database: Create Transaction (Pending)
    Backend-->>Frontend: Payment Initiated
    Frontend->>Customer: Show Payment Gateway
    Customer->>Frontend: Complete Payment
    Frontend->>Backend: POST /api/transactions/confirm
    Backend->>Database: Update Transaction (Success)
    Backend->>Database: Update Artwork (Sold)
    Backend-->>Frontend: Purchase Successful
    Frontend-->>Customer: Show Success Message
```
