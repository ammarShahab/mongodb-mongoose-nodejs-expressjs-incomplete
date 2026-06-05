# PostgreSQL + Prisma + Node.js + Express.js + JWT + NeonDB ()

A starter project for building an API with PostgreSQL, Prisma, Node.js, Express.js, and JWT authentication.

## Overview

This repository is set up for a typical backend stack that uses:

- `Node.js` for the runtime
- `Express.js` for the HTTP API
- `Prisma` for database access and migrations
- `PostgreSQL` as the database
- `JWT` for authentication and authorization

## Current Status

The project is currently at an initial scaffold stage. At the moment, the root contains only the `package.json` file, so the README is intentionally minimal and ready to expand as the application grows.

## Planned Structure

When the app is implemented, a common structure might look like this:

- `src/` for application code
- `prisma/` for schema and migrations
- `routes/` for API routes
- `controllers/` for request handlers
- `middlewares/` for auth and request processing
- `utils/` for shared helpers

## Getting Started

Once the project dependencies and source files are added, the typical workflow will be:

1. Install dependencies.
2. Configure environment variables.
3. Set up the PostgreSQL database.
4. Run Prisma migrations and generate the client.
5. Start the development server.

## Scripts

The current `package.json` only includes a placeholder test script. Add your application scripts here as the project takes shape.

## Contributing

Feel free to extend this README as the API, database schema, and authentication flow are implemented.

Flow:

1. installed express and nodemon "npm install express && npm install --save-dev nodemon"

2. created a src folder and make a server.js file

3. As we are using "const express = require("express")" in our server.js file, we need to add "type": "module" in our package.json file which is the new way of importing modules in nodejs.

4.0 created a route Folder and make a movieRoute.js file

4.1 created a router

4.2 created a route

4.3 export the router

4.4 import the movieRoute

4.5 use the movieRoute

4.6 created other route also

4.7 install prisma orm "npx prisma init" and after that "npm install prisma --save-dev" and "npm i @prisma/client" for autocompletion

5. how to create a new database for new project in previous cluster

- go to "Database & Network Access" from the left sidebar
- click on "ADD NEW DATABASE USER"
- enter a name for the database and copy the auto generated password and name
- click on "Cluster" from the left sidebar => "Browse Collections" => "CREATE DATABASE" => name the database and click on "CREATE"
- click on "Connect" and get the code

- next thing will learn later (incomplete)
