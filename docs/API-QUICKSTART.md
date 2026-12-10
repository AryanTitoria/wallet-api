# Wallet API quickstart

The Wallet API provides five endpoints for account creation, balance lookup, deposits, transfers, and account transaction history. The reference covers the Spring Boot implementation at version `0.0.1-SNAPSHOT`.

## Start the application

Use Java 21 or later, the included Maven wrapper, and MySQL. Create a development database named `wallet_db` and set `DB_PASSWORD` in the shell. The default datasource is `jdbc:mysql://localhost:3306/wallet_db` with username `root`. Set `SPRING_DATASOURCE_URL` and `SPRING_DATASOURCE_USERNAME` if your development database differs.

| Platform | Run from the Wallet API repository |
| --- | --- |
| Windows PowerShell | `./mvnw.cmd spring-boot:run` |
| macOS or Linux | `./mvnw spring-boot:run` |

Open `http://localhost:8081/docs/index.html`. Swagger UI loads from a version-pinned CDN. Use the OpenAPI download or Postman collection if your browser cannot reach the CDN.

The current application has no authentication. Keep this instance local and use a test database with fictional account details. Each successful deposit or transfer changes balances. If a write times out, check the account and recent history before repeating the request because the API does not define an idempotency key.

## Run the first workflow

1. Open **POST /accounts** in Swagger UI, select **Try it out**, and create two accounts using unique `@example.test` emails. Copy the returned IDs.
2. Open **POST /accounts/{id}/deposit**, enter the first ID, and submit `{"amount":100.00}`. Expect HTTP 201 and a `DEPOSIT` transaction.
3. Open **POST /transfers**. Provide the two IDs as `fromAccountId` and `toAccountId`, with `amount` set to `25.50`. Expect HTTP 201 and a `TRANSFER` transaction.
4. Use **GET /accounts/{id}** to verify balances of 74.50 and 25.50. Open **GET /accounts/{id}/transactions** for the source account to view the transfer and deposit, newest first.

## Use Postman

Download and import the collection from the docs header. Keep `baseUrl` at `http://localhost:8081` unless your local port differs. Run the requests in order with the Collection Runner. The first two requests create unique accounts on each run and store their IDs. The remaining requests verify balances, transaction history, and HTTP 400, 404, and 422 responses.

## Handle errors

| Status | Example | Next step |
| --- | --- | --- |
| 400 Bad Request | `{"error":"Email already registered"}` | Use a different email. For amount validation, use at least 0.01. For a transfer, use two different IDs. |
| 404 Not Found | `{"error":"Account not found: 999999"}` | Check the ID returned by account creation. |
| 422 Unprocessable Entity | `{"error":"Insufficient balance in account 1"}` | Check the source balance and choose an amount within it. |

Application-level errors handled by the controller advice use the `error` property. Malformed JSON, invalid path parameters, and unexpected server failures can use a different Spring error response. Client code should branch on the HTTP status and treat the error text as diagnostic detail.

Use decimal amounts with at most two fractional digits to match database storage. A transaction timestamp is a local date and time without a UTC offset. Transaction history includes incoming and outgoing transfers, and the API returns the entire list.
