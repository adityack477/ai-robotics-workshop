# AI & Robotics Summer Workshop - Kidrove Assignment

A workshop landing page built for the Kidrove frontend + backend assignment.
The page is for an **AI & Robotics Summer Workshop** targeting kids aged 8 to 14.

---

## Project Structure

```
ai-robotics-workshop/
  client/   --> React + Vite + Tailwind CSS frontend
  server/   --> Express.js + MongoDB backend
```

---

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS
- **Backend:** Express.js, Mongoose, MongoDB Atlas
- **Others:** CORS, dotenv, nodemon

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/ai-robotics-workshop.git
cd ai-robotics-workshop
```

### 2. Backend Setup

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

The API will start on `http://localhost:5000`.

### 3. Frontend Setup

```bash
cd ../client
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## API

**POST** `/api/enquiry`

Request body:

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "phone": "9876543210"
}
```

Success response (201):

```json
{
  "success": true,
  "message": "Enquiry submitted successfully! We will contact you soon.",
  "data": {
    "id": "...",
    "name": "Rahul Sharma",
    "email": "rahul@example.com"
  }
}
```

Error response (400):

```json
{
  "success": false,
  "message": "Please enter a valid 10 digit phone number"
}
```

---

## Features

- Fully responsive layout matching Kidrove website style
- Workshop details section with icon cards
- Learning outcomes checklist
- FAQ accordion (no external library)
- Registration form with client side and server side validation
- Loading spinner while submitting
- Success and error message after form submit
- MongoDB Atlas integration via Mongoose

---

## Approach

I started by studying the Kidrove website screenshots carefully to understand
the color palette (pink CTAs, teal accents, purple gradients), typography
(Poppins for headings, Inter for body), and card based layout style. I built
each section as its own React component for clean separation of concerns.

For the backend I kept it simple: Express with Mongoose, one route, with both
server side and client side validation so data quality is enforced at both ends.

**If I had more time I would:**
- Add an email confirmation using Nodemailer after successful registration
- Add an admin dashboard to view all enquiries
- Add TypeScript to the codebase for better type safety
- Deploy the frontend to Vercel and backend to Render with proper environment
  variable configuration

---

## Author

Built as part of the Kidrove frontend assignment.
