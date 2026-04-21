# College-Transportation-Management-System
The College Transportation Management System is a full-stack web application which is used to manage and organize day-to-day transport operations. It provides a centralized dashboard that handles passengers, employees, vehicles, routes, user registration and payments efficiently.

**Features:**
1. Passenger Management 
    -Register and manage passenger details
    -Store personal and contact information
2. Employee Management
    -Add and manage staff (drivers/admins)
    -Maintain role-based data
3. Vehicle Management
    -Add and track vehicles
    -Maintain vehicle-related information
4. Route Management
    -Create and manage transport routes
    -Assign vehicles to routes
5. Registration System
    -Handle user registrations for transport services
6. Payment System
    -Record and track payments
    -Generate unique payment IDs
**
Tech Stack:**
1. Frontend:-
React.js
Axios
CSS
2. Backend:-
Node.js
Express.js
Mongoose
3. Database:-
MongoDB

**Project Structure:**

FSD PROJ 
│ 
├── fsd/ # Frontend (React) 
│ └── src/components/ 
         └── Dashboard.js 
         └── EmployeeForm.js 
         └── NavBar.js 
         └── PassengerForm.js 
         └── PaymentForm.js 
         └── RegistrationForm.js 
         └── RouteForm.js 
         └── VehicleForm.js 
  └── README.md 
│ 
├── backend/ # Backend (Express) 
│ ├── routes/ 
        └── auth.js 
        └── employees.js 
        └── index.js 
        └── passengers.js 
        └── payments.js 
        └── routes.js 
        └── vehicles.js 
│ ├── models/ 
        └── Employee.js 
        └── Passenger.js 
        └── Payment.js 
        └── Route.js 
        └── User.js 
        └── Vehicle.js 
│ └── server.js
