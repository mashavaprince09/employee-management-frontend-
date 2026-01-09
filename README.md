# Employee Management Frontend

A modern Angular 21 frontend application for employee management with full CRUD operations. This application provides an intuitive interface for creating, viewing, listing, and updating employee records.

## Features

- **Employee List** - View all employees with quick access to details
- **Create Employee** - Add new employees to the system
- **View Employee Details** - Display comprehensive employee information
- **Update Employee** - Modify existing employee records
- **Responsive Design** - Modern UI built with Angular 21
- **Real-time Updates** - Automatic UI updates with RxJS

## Prerequisites

- Node.js (v18 or higher recommended)
- npm (v11.6.2 or higher)
- Angular CLI (v21.0.4)

## Backend Setup

**IMPORTANT:** This frontend requires the backend REST API to be running first.

1. Clone the backend repository:
   ```bash
   git clone https://github.com/mashavaprince09/employee-management-rest-api-backend
   ```

2. Follow the backend setup instructions in its README to start the API server

3. Ensure the backend is running before starting this frontend application

## Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/mashavaprince09/employee-management-rest-api-backend
   cd employee-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Development Server

To start a local development server, run:

```bash
npm start
```

Or alternatively:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Building

To build the project for production:

```bash
npm run build
```

This will compile your project and store the build artifacts in the `dist/` directory. The production build optimizes your application for performance and speed.

## Running Tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner:

```bash
npm test
```

## Project Structure

```
src/
├── app/
│   ├── create-employee/    # Employee creation component
│   ├── employee-list/       # Employee listing component
│   ├── employee-details/    # Employee details view
│   ├── update-employee/     # Employee update component
│   ├── employee.ts          # Employee model
│   ├── employee-service.ts  # HTTP service for API calls
│   └── app-routing-module.ts # Application routing
└── ...
```

## Technologies Used

- **Angular 21.0.0** - Frontend framework
- **TypeScript 5.9.2** - Programming language
- **RxJS 7.8.0** - Reactive programming
- **Angular Router** - Client-side routing
- **Vitest** - Unit testing framework

## Backend Repository

This frontend connects to the Spring Boot REST API backend:
[employee-management-rest-api-backend](https://github.com/mashavaprince09/employee-management-rest-api-backend)

## Additional Resources

- [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli)
- [Angular Documentation](https://angular.dev)

## License

This project is available for educational and personal use.
