TASK-1/

 backend/
 controllers/     → Handles request & response only
 services/         → Contains all business logic
 repositories/     → Handles database operations
 models/           → Database schema (Product, Order)
 server.js         → Application entry point


 frontend/
 src/App.jsx       → UI for listing products and placing orders


 README.md             → Project documentation


 API Explanation 

1. GET/products
Fetches the list of products from the database.
Purpose:
->Used by frontend to display all products.

2. POST/orders

Places an order and performs all required logic:
-> Checks if product exists
-> Checks stock availability
-> Rejects order if stock is insufficient
-> Reduces product stock
-> Creates order record
-> Executes everything inside a single database transaction
No extra APIs were created beyond these two.



Where Business Logic is Handled

All business logic is implemented inside: backend/services/orderService.js

This includes:
-> Validation
-> Stock checks
-> Transaction handling
-> Order creation

Controllers only handle request/response and contain no business logic.
Frontend also contains no business logic.