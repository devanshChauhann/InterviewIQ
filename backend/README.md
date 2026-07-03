# MockInterview Backend

Independent Express backend skeleton for the AI Mock Interview platform.

## Setup

```bash
cd C:\Users\aryan\Documents\mockinterview\backend
npm install
```

## Run

```bash
npm run dev
```

or:

```bash
npm start
```

## Available Endpoint

```text
GET /api/health
```

Returns a simple service health response.

## Authentication Endpoints

Base URL:

```text
http://localhost:5000/api/v1/auth
```

### Register

```http
POST /api/v1/auth/register
Content-Type: application/json
```

```json
{
  "fullName": "Aryan",
  "email": "aryan@example.com",
  "password": "password123"
}
```

### Login

```http
POST /api/v1/auth/login
Content-Type: application/json
```

```json
{
  "email": "aryan@example.com",
  "password": "password123"
}
```

### Get Current User

```http
GET /api/v1/auth/me
Authorization: Bearer <token>
```

### Update Profile

```http
PUT /api/v1/auth/profile
Authorization: Bearer <token>
Content-Type: application/json
```

```json
{
  "fullName": "Aryan Sharma",
  "avatar": "https://example.com/avatar.png"
}
```

Passwords are hashed with bcrypt before saving and are never returned in API responses.

## Resume Endpoints

Base URL:

```text
http://localhost:5000/api/v1/resume
```

All resume routes require:

```http
Authorization: Bearer <token>
```

### Upload Resume

```http
POST /api/v1/resume/upload
Content-Type: multipart/form-data
Authorization: Bearer <token>
```

Form field:

```text
resume=<PDF file, max 5MB>
```

Example response:

```json
{
  "success": true,
  "resumeId": "665f1a2b3c4d5e6f78901234",
  "skills": ["React", "Node.js", "MongoDB"],
  "email": "user@example.com",
  "phone": "+91XXXXXXXXXX"
}
```

### Get Resume By ID

```http
GET /api/v1/resume/:id
Authorization: Bearer <token>
```

Only the owner can access a resume.

### Get Current User Resume

```http
GET /api/v1/resume/me
Authorization: Bearer <token>
```

Returns the most recently uploaded resume for the authenticated user.

## Interview Question Generation

Base URL:

```text
http://localhost:5000/api/v1/interviews
```

All interview routes require:

```http
Authorization: Bearer <token>
```

Set the OpenAI key in `.env`:

```env
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4.1-mini
```

If OpenAI is unavailable or the key is missing, the backend generates fallback questions.

### Create Interview

```http
POST /api/v1/interviews/create
Authorization: Bearer <token>
Content-Type: application/json
```

```json
{
  "jobRole": "Frontend Developer",
  "experienceLevel": "Fresher",
  "interviewType": "Technical",
  "difficulty": "Medium",
  "questionCount": 10,
  "resumeId": "<resume-id>"
}
```

Example response:

```json
{
  "success": true,
  "interview": {
    "_id": "...",
    "jobRole": "Frontend Developer",
    "experienceLevel": "Fresher",
    "interviewType": "Technical",
    "difficulty": "Medium",
    "status": "pending",
    "questions": [
      {
        "id": 1,
        "category": "Technical",
        "question": "Explain React Virtual DOM."
      }
    ]
  }
}
```

### List User Interviews

```http
GET /api/v1/interviews
Authorization: Bearer <token>
```

### Get Interview By ID

```http
GET /api/v1/interviews/:id
Authorization: Bearer <token>
```

Only the owner can access an interview.

## Answer Evaluation & Reports

Base URL:

```text
http://localhost:5000/api/v1/evaluations
```

All evaluation routes require:

```http
Authorization: Bearer <token>
```

The backend uses the OpenAI Responses API for structured answer evaluation. If OpenAI is unavailable or `OPENAI_API_KEY` is missing, a rule-based fallback evaluation is generated.

### Submit Answer

```http
POST /api/v1/evaluations/submit
Authorization: Bearer <token>
Content-Type: application/json
```

```json
{
  "interviewId": "<interview-id>",
  "questionId": 1,
  "question": "Explain React Virtual DOM.",
  "answer": "Virtual DOM is a lightweight copy of the real DOM..."
}
```

Example response:

```json
{
  "success": true,
  "evaluation": {
    "score": 82,
    "strengths": ["Good understanding of Virtual DOM"],
    "weaknesses": ["Missed reconciliation explanation"],
    "suggestions": ["Explain diffing algorithm"],
    "idealAnswer": "..."
  }
}
```

### Complete Interview

```http
POST /api/v1/evaluations/complete
Authorization: Bearer <token>
Content-Type: application/json
```

```json
{
  "interviewId": "<interview-id>"
}
```

### Get Interview Report

```http
GET /api/v1/evaluations/report/:interviewId
Authorization: Bearer <token>
```

Example report:

```json
{
  "success": true,
  "report": {
    "overallScore": 82,
    "technicalScore": 84,
    "communicationScore": 81,
    "confidenceScore": 80,
    "questionsAnswered": 5,
    "overallStrengths": ["Clear explanations"],
    "overallWeaknesses": ["Needs more technical depth"],
    "recommendations": ["Practice structured answers with examples"]
  }
}
```

## Analytics & Performance Tracking

Base URL:

```text
http://localhost:5000/api/v1/analytics
```

All analytics routes require:

```http
Authorization: Bearer <token>
```

### Overview

```http
GET /api/v1/analytics/overview
```

```json
{
  "success": true,
  "analytics": {
    "totalInterviews": 25,
    "completedInterviews": 20,
    "averageScore": 81,
    "bestScore": 95,
    "practiceHours": 18
  }
}
```

### Trends

```http
GET /api/v1/analytics/trends
```

```json
{
  "success": true,
  "trends": [
    { "date": "2026-06-01", "score": 72 },
    { "date": "2026-06-10", "score": 85 }
  ]
}
```

### Skills

```http
GET /api/v1/analytics/skills
```

```json
{
  "success": true,
  "skills": {
    "React": 84,
    "JavaScript": 78,
    "MongoDB": 65,
    "System Design": 59
  }
}
```

### Weaknesses

```http
GET /api/v1/analytics/weaknesses
```

```json
{
  "success": true,
  "weaknesses": ["System Design", "SQL Optimization", "Behavioral Communication"]
}
```

### Recommendations

```http
GET /api/v1/analytics/recommendations
```

```json
{
  "success": true,
  "recommendations": [
    "Practice DSA problems",
    "Improve SQL query optimization",
    "Work on behavioral storytelling"
  ]
}
```

### Achievements

```http
GET /api/v1/analytics/achievements
```

```json
{
  "success": true,
  "achievements": ["First Interview", "Top Performer", "Consistent Learner"]
}
```

### Monthly Statistics

```http
GET /api/v1/analytics/monthly
```

```json
{
  "success": true,
  "monthly": {
    "interviewsCompletedThisMonth": 4,
    "averageMonthlyScore": 82,
    "mostPracticedRole": "Frontend Developer"
  }
}
```

## Notes

This backend is separate from the frontend project. No frontend files are required or modified to run it.
