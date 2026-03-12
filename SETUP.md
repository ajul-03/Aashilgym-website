# Project Setup Guide

## 1. Supabase Setup (Backend)
This project uses **Supabase** for Authentication and Database.

1.  **Create a Project**: Go to [supabase.com](https://supabase.com) and create a new project.
2.  **Database Schema**:
    *   Go to the **SQL Editor** in your Supabase dashboard.
    *   Open the `supabase_schema.sql` file from this project.
    *   Copy the entire content and paste it into the SQL Editor.
    *   Click **Run** to create all tables and security policies.
3.  **Authentication Settings**:
    *   Go to **Authentication > Providers** and ensure **Email** is enabled.
    *   (Optional) Disable "Confirm email" in **Authentication > URL Configuration** for faster testing.

## 2. Environment Variables
1.  In your Supabase project, go to **Settings > API**.
2.  Copy the **Project URL** and **anon public key**.
3.  Create a file named `.env.local` in the root of your project folder.
4.  Add the following lines (replace with your actual keys):

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

## 3. Running the App
1.  Install dependencies (if not done):
    ```bash
    npm install
    ```
2.  Start the development server:
    ```bash
    npm run dev
    ```
3.  Open [http://localhost:3000](http://localhost:3000) on your mobile or desktop.

## Mobile Testing
To test on your mobile phone:
1.  Ensure your phone and computer are on the same Wi-Fi.
2.  Find your computer's local IP address (e.g., `192.168.1.5`).
3.  On your phone browser, visit `http://192.168.1.5:3000`.
