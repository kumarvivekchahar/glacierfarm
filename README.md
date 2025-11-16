# Portable Cold Storage - Netlify Deployment Guide

This guide will walk you through the process of deploying the Portable Cold Storage application to Netlify.

## Prerequisites

- A Netlify account
- A MongoDB Atlas account (or another cloud-hosted MongoDB provider)
- Git installed on your local machine

## Deployment Steps

1.  **Fork and Clone the Repository:**
    - Fork this repository to your GitHub account.
    - Clone your forked repository to your local machine.

2.  **Create a `.env` File:**
    - In the root of the project, create a new file named `.env`.
    - Add the following environment variable to the file, replacing `<your-mongodb-uri>` with your actual MongoDB connection string:
      ```
      MONGO_URI=<your-mongodb-uri>
      ```

3.  **Connect to Netlify:**
    - Log in to your Netlify account.
    - Click the "Add new site" button and select "Import an existing project."
    - Choose your Git provider and select your forked repository.

4.  **Configure Build Settings:**
    - Netlify will automatically detect the build settings from the `netlify.toml` file. You shouldn't need to change anything here.
    - **Important:** You must add your `MONGO_URI` as an environment variable in the Netlify UI.
      - Go to "Site settings" > "Build & deploy" > "Environment."
      - Add a new variable with the key `MONGO_URI` and the value of your MongoDB connection string.

5.  **Deploy Your Site:**
    - Click the "Deploy site" button.
    - Netlify will build and deploy your application. You can monitor the progress in the "Deploys" tab.

## Local Development

To run the application locally, you can use the Netlify CLI:

1.  **Install Dependencies:**
    ```
    npm install
    ```

2.  **Run the Development Server:**
    ```
    npm run netlify:dev
    ```
    - This will start the frontend and the serverless functions on `http://localhost:8888`.

**Note:** If you encounter issues with the `netlify dev` command, you can run the frontend and backend separately:
- To run the frontend: `npm run dev`
- To test the serverless functions, you will need to deploy them to a preview environment on Netlify.
