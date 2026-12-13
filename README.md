# Sweety-BGT
A full-stack health tracking application built with React, Node.js, Express, and PostgreSQL, enabling users to securely manage daily blood glucose readings, track trends, and generate meaningful health reports.
The application allows users to securely register, log in, manage daily glucose readings and view reports for different time periods.

Technologies Used

Frontend
React.js
JavaScript
HTML
CSS
Axios
React Router DOM

Backend
Node.js
Express.js
JSON Web Token (JWT)
bcrypt

Database
PostgreSQL

Tools
Visual Studio Code
Postman
pgAdmin
Git and GitHub


I have created my workspace then named Sweety-BGT,then I created folder backend and fronend. 

BackEnd SetUp-I Initialized node package module(npm),then I installed express and pg,bcrypt for PgAdmin which is DataBase Connection and Password Hashing BackEnd setUp Completed 

FrontEnd SetUp-I created a React application inside the frontend folder using Vite.
Initialized the React project using Vite.
Installed the required dependencies using npm install.
Installed Axios for connecting the frontend with backend REST APIs.
Installed React Router DOM for navigation between pages such as Login, Signup, Dashboard, Reading History and Reports.
Created separate folders for components, pages, services and styles to maintain a clean project structure.

To Start the Application 
BackEnd - node server.js
FronEnd - npm run dev

Features

1. User Authentication
   User registration and login.
   Password hashing using bcrypt.
   JWT-based authentication.
   Protected routes and user-specific data access.

2. Glucose Reading Management
   Add glucose readings.
   View all readings.
   View individual readings.
   Update existing readings.
   Delete readings.
   
4. Reading Validation
   Glucose value must be between 40 and 600 mg/dl.
   Only whole numbers are accepted.
   Only one reading per time slot per day.
   Maximum of four readings per day.
   Future dates are not allowed.

   4.1 Reading Time Slots
      Morning (fasting)
      After breakfast
      After lunch
      After dinner

5. Reports
   Daily Report: Displays readings and statistics for a selected date.
   Month-to-Date Report: Displays statistics from the beginning of the selected month up to the selected date.
   Previous Month Report: Displays statistics for the entire previous month.

   Reports include:
      Highest glucose value
      Lowest glucose value
      Average glucose value
      Total number of readings
