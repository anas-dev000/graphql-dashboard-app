# GraphQL Dashboard Application

## Overview

This project is a full-stack web application designed to manage users and companies using a GraphQL API and a modern React frontend. The application provides a professional dashboard interface to perform CRUD (Create, Read, Update, Delete) operations for both users and companies, with a focus on clean UI/UX principles and responsive design.

## Features

- **User Management**:
  - Add new users with first name, age, and optional company association.
  - View a list of users with their details (name, age, company).
  - Edit user details (name, age, company).
  - Delete users with immediate UI updates.
- **Company Management**:
  - Add new companies with name and slogan.
  - View a list of companies with their associated users.
  - Edit company details (name, slogan).
  - Delete companies with confirmation prompts.
- **Responsive Dashboard**:
  - Tab-based navigation to switch between Users and Companies sections.
  - Clean and modern UI with Tailwind CSS for consistent styling.
  - Modals for editing users and companies to enhance user experience.
- **Real-Time Updates**:
  - Uses Apollo Client's `refetchQueries` to ensure the UI reflects changes immediately after CRUD operations.
- **GraphQL Backend**:
  - GraphQL API with queries for fetching single/all users and companies.
  - Mutations for creating, updating, and deleting users and companies.
  - Optimized data fetching with DataLoader to reduce database queries.

## Tech Stack

- **Frontend**:
  - React: For building the user interface.
  - Apollo Client: For GraphQL queries and mutations.
  - Tailwind CSS: For responsive and modern styling.
- **Backend**:
  - Node.js: Server runtime environment.
  - Express: Web server framework.
  - GraphQL: API query language.
  - Mongoose: MongoDB object modeling.
  - DataLoader: For batching and caching database queries.
- **Database**:
  - MongoDB: NoSQL database for storing users and companies.

## Project Structure

### Backend

- **`server.js`**: Configures the Express server, connects to MongoDB, and sets up the GraphQL endpoint.
- **`schema.js`**: Defines the GraphQL schema with queries (`user`, `users`, `company`, `companies`) and mutations (`addUser`, `updateUser`, `deleteUser`, `addCompany`, `updateCompany`, `deleteCompany`).
- **`types.js`**: Defines GraphQL types (`UserType`, `CompanyType`) with relationships between users and companies.
- **`loaders.js`**: Implements DataLoader for efficient data fetching (batches company and user queries).
- **`companyModel.js`**: Mongoose schema for the Company model.
- **`userModel.js`**: Mongoose schema for the User model.
- **`index.js`**: Exports Mongoose models for use in other files.

### Frontend

- **`App.jsx`**: Main component with a tab-based dashboard layout for Users and Companies sections.
- **`UsersList.jsx`**: Displays a list of users with options to edit and delete, using a Tailwind-styled table and modal.
- **`AddUserForm.jsx`**: Form for adding new users, styled with Tailwind CSS.
- **`CompaniesList.jsx`**: Displays a list of companies with their users, with options to edit and delete, using Tailwind-styled cards and modal.
- **`AddCompanyForm.jsx`**: Form for adding new companies, styled with Tailwind CSS.
- **`graphql.js`**: Defines GraphQL queries and mutations for frontend-backend communication.
- **`apolloClient.js`**: Configures the Apollo Client for GraphQL requests.
- **`index.js`**: Entry point for the React application, including Tailwind CSS.
- **`index.css`**: Tailwind CSS configuration and custom styles.

## Setup Instructions

### Prerequisites

- Node.js
- MongoDB (running locally on `mongodb://localhost:27017/testdb`)

### Backend Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd day-1
   ```
