# Startup Idea Document: BahaGuard Butuan

## 1. Project Summary

BahaGuard Butuan is a disaster resiliency MVP that helps Butuan City residents report flood conditions and helps local responders share evacuation guidance. The project focuses on one feasible local problem: delayed and scattered flood information during heavy rain.

## 2. Problem Chosen

**Problem Area:** Disaster Resiliency

**Local Problem:** Residents often need fast information during flooding: which streets are passable, which barangays are affected, and where evacuation centers are open. Information may be spread across group chats, social media posts, or word of mouth.

**Why this is feasible:** The MVP can be built with standard full-stack features: authentication, report forms, database records, dashboard views, and alert posts.

## 3. Target Users

- Residents: submit flood reports and read alerts.
- Barangay watchers / volunteers: verify reports and monitor affected areas.
- City responders / instructors: post alerts and update report statuses.

## 4. MVP Solution

BahaGuard Butuan provides:

1. Flood report submission with barangay, street, water level, urgency, notes, and optional image URL.
2. Community dashboard showing latest reports, active alerts, and open evacuation centers.
3. Responder panel for publishing localized alerts.
4. Supabase database with authentication and row-level security.

## 5. Core User Flow

1. A resident sees rising flood water.
2. They open BahaGuard and submit a report.
3. The report appears on the dashboard as a new item.
4. A responder verifies the report and posts an alert.
5. Residents check the nearest open evacuation center.

## 6. Technical Architecture

- Next.js App Router is used for frontend pages and backend API routes.
- Supabase Auth handles sign up and sign in.
- Supabase Postgres stores reports, alerts, evacuation centers, and user profiles.
- Row Level Security controls who can create and manage records.
- Vercel hosts the web app.

## 7. Database Tables

- profiles: user role and barangay.
- flood_reports: resident flood submissions.
- evacuation_centers: shelters, capacity, contact, and status.
- alerts: responder announcements.

## 8. Business / Sustainability

The project can be sustained through a local government or school partnership. A city or barangay could sponsor the system for disaster preparedness. Future revenue options include paid dashboard customization, SMS alert integration, and analytics reports for local planners.

## 9. Pitch Hook

When flooding starts, every minute matters. BahaGuard turns scattered community updates into one simple dashboard for reports, alerts, and evacuation guidance.

## 10. Team Roles

- Hacker: builds the Next.js app, API routes, and Supabase integration.
- Hipster: designs the Figma prototype and mobile-first user experience.
- Hustler: validates the problem, prepares the pitch, and explains sustainability.

## 11. Rubric Alignment

- Innovation: solves a local disaster coordination problem.
- Technical Complexity: uses authentication, database, API routes, RLS, and deployment.
- Feasibility: small enough for an MVP, locally relevant, and testable.
- Presentation: clear 7-minute pitch with hook, solution, demo, and sustainability.
