# Sainterview Backend API Documentation

This comprehensive documentation covers all endpoints implemented in the Sainterview backend API. It includes request/response formats, required headers, and example payloads based on the actual implementation in the codebase.

## Table of Contents

1. Authentication

   - Organization Registration
   - Organization Login
   - Attendee Login

2. Interview Management

   - Create Interview Preview
   - Create Interview
   - Get Interview Details
   - Get All Interviews
   - Get Interview Scores

3. Organization Management

   - Get Organization Details

4. Attendee Management

   - Get Attendees
   - Upload Response
   - Submit Attendee Response
   - Upload Details
   - Get Interview for Attendee

5. Avatar Management
   - Get Avatar

---

## Authentication

### Organization Registration

Registers a new organization.

**Endpoint:** `POST /organization/register`

**Authentication:** None

**Request Body:**

```json
{
  "email": "organization@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Response:**

```json
{
  "error": "Email already exists"
}
```

### Organization Login

Logs in an existing organization.

**Endpoint:** `POST /organization/login`

**Authentication:** None

**Request Body:**

```json
{
  "email": "organization@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Response:**

```json
{
  "error": "Invalid credentials"
}
```

### Attendee Login

Logs in an attendee with an interview ID.

**Endpoint:** `POST /attendee/login/:id`

**URL Parameters:**

- `id`: Interview ID (UUID format)

**Authentication:** None

**Request Body:**

```json
{
  "email": "attendee@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Response:**

```json
{
  "error": "Invalid credentials"
}
```

---

## Interview Management

### Create Interview Preview

Generates interview questions based on provided parameters.

**Endpoint:** `POST /interview/preview`

**Authentication:** Organization JWT token required

**Headers:**

- `Authorization`: `Bearer {token}`

**Request Body:**

```json
{
  "industry": "Technology",
  "job_role": "Frontend Developer",
  "job_description": "We are seeking a skilled Frontend Developer with expertise in React and modern JavaScript frameworks. The ideal candidate will have a strong understanding of responsive design, state management, and web accessibility.",
  "designation": "Software Engineer",
  "job_level": "Mid-level",
  "culture_fit": "We value teamwork, innovation, and continuous learning. Our team is collaborative and fast-paced, with a focus on delivering high-quality products.",
  "generated_count": "5",
  "parameters": [
    "Technical Knowledge",
    "Communication",
    "Problem Solving",
    "Teamwork",
    "Initiative"
  ]
}
```

**Response:**

```json
{
  "data": {
    "preview_id": "ae23f891-5dee-4aa6-8a41-3f4e69c76c82",
    "industry": "Technology",
    "job_role": "Frontend Developer",
    "designation": "Software Engineer",
    "job_level": "Mid-level",
    "generated_questions": [
      {
        "question": "Tell me about your experience with React and modern JavaScript frameworks.",
        "answer": ""
      },
      {
        "question": "How do you approach responsive design challenges?",
        "answer": ""
      },
      {
        "question": "Can you explain how you've implemented state management in a previous project?",
        "answer": ""
      },
      {
        "question": "Describe a difficult technical problem you solved recently and your approach.",
        "answer": ""
      },
      {
        "question": "How do you ensure web accessibility in your projects?",
        "answer": ""
      }
    ]
  }
}
```

**Error Response:**

```json
{
  "error": "Failed to generate interview preview: insufficient parameters"
}
```

### Create Interview

Creates an interview using a previously generated preview.

**Endpoint:** `POST /interview/create`

**Authentication:** Organization JWT token required

**Headers:**

- `Authorization`: `Bearer {token}`

**Request Body:**

```json
{
  "id": "ae23f891-5dee-4aa6-8a41-3f4e69c76c82",
  "industry": "Technology",
  "job_role": "Frontend Developer",
  "job_description": "We are seeking a skilled Frontend Developer with expertise in React and modern JavaScript frameworks.",
  "designation": "Software Engineer",
  "job_level": "Mid-level",
  "culture_fit": "We value teamwork, innovation, and continuous learning.",
  "opening_remarks": "Welcome to your interview! We're excited to learn more about your skills and experience.",
  "closing_remarks": "Thank you for completing this interview. We'll review your responses and get back to you soon.",
  "avatar_id": 3,
  "parameters": [
    "Technical Knowledge",
    "Communication",
    "Problem Solving",
    "Teamwork",
    "Initiative"
  ],
  "participants": ["candidate1@example.com", "candidate2@example.com"],
  "start_time": "2025-07-10T10:00:00.000Z",
  "end_time": "2025-07-10T11:00:00.000Z",
  "generated_questions": [
    {
      "question": "Tell me about your experience with React and modern JavaScript frameworks.",
      "answer": ""
    },
    {
      "question": "How do you approach responsive design challenges?",
      "answer": ""
    }
  ]
}
```

**Response:**

```json
{
  "data": "Your interview is being processed. You will get an email once created."
}
```

**Error Response:**

```json
{
  "error": "Failed to create interview: invalid parameters"
}
```

### Get Interview Details

Gets details for a specific interview. Accessible by both organizations and attendees.

**Endpoint:** `GET /interview/:id`

**URL Parameters:**

- `id`: Interview ID (UUID format)

**Authentication:** JWT token required (attendee or organization)

**Headers:**

- `Authorization`: `Bearer {token}`

**Response for Organization:**

```json
{
  "success": true,
  "data": {
    "id": "ae23f891-5dee-4aa6-8a41-3f4e69c76c82",
    "title": "Frontend Developer Interview",
    "industry": "Technology",
    "job_role": "Frontend Developer",
    "job_description": "We are seeking a skilled Frontend Developer...",
    "designation": "Software Engineer",
    "job_level": "Mid-level",
    "culture_fit": "We value teamwork, innovation...",
    "status": "active",
    "opening_remarks": "Welcome to your interview! We're excited to learn more about you.",
    "closing_remarks": "Thank you for your time today. We'll be in touch soon.",
    "avatar": {
      "id": 3,
      "thumbnail_path": "https://sainterview.in/avatars/3.png"
    },
    "start_time": "2025-07-10T10:00:00.000Z",
    "end_time": "2025-07-10T11:00:00.000Z",
    "questions": [
      {
        "id": "q1",
        "question": "Tell me about your experience with React?",
        "order": 1,
        "video_url": "https://presigned-url.example.com/video1.mp4?token=xyz",
        "audio_url": "https://presigned-url.example.com/audio1.mp3?token=xyz"
      },
      {
        "id": "q2",
        "question": "What are your strengths and weaknesses?",
        "order": 2,
        "video_url": "https://presigned-url.example.com/video2.mp4?token=xyz",
        "audio_url": "https://presigned-url.example.com/audio2.mp3?token=xyz"
      }
    ],
    "attendees": [
      {
        "id": "att-123",
        "email": "candidate1@example.com",
        "status": "invited"
      },
      {
        "id": "att-456",
        "email": "candidate2@example.com",
        "status": "attended"
      }
    ]
  }
}
```

**Response for Attendee:**

```json
{
  "success": true,
  "data": {
    "id": "ae23f891-5dee-4aa6-8a41-3f4e69c76c82",
    "title": "Frontend Developer Interview",
    "company_name": "Tech Company Inc.",
    "company_profile": "https://sainterview.in/logos/default.png",
    "thumbnail": "https://sainterview.in/thumbnails/ae23f891-5dee-4aa6-8a41-3f4e69c76c82.jpg",
    "designation": "Frontend Developer",
    "department": "Engineering",
    "industry": "Technology",
    "job_role": "Software Development",
    "job_level": "Mid-level",
    "avatar": {
      "id": 3,
      "thumbnail_path": "https://sainterview.in/avatars/3.png"
    },
    "questions": [
      {
        "id": "q1",
        "question": "Tell us about your experience with React?",
        "audio_url": "https://presigned-url.example.com/question1.mp3?token=xyz",
        "index": 0
      },
      {
        "id": "q2",
        "question": "What are your strengths and weaknesses?",
        "audio_url": "https://presigned-url.example.com/question2.mp3?token=xyz",
        "index": 1
      }
    ],
    "total_questions": 2,
    "start_time": "2025-07-10T10:00:00.000Z",
    "end_time": "2025-07-10T11:00:00.000Z",
    "status": "active",
    "opening_remarks": "Welcome to your interview! We're excited to learn more about you.",
    "closing_remarks": "Thank you for your time today. We'll be in touch soon."
  }
}
```

**Error Response:**

```json
{
  "success": false,
  "error": "Interview not found"
}
```

### Get All Interviews

Gets all interviews for an organization with details.

**Endpoint:** `GET /interview`

**Authentication:** Organization JWT token required

**Headers:**

- `Authorization`: `Bearer {token}`

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "ae23f891-5dee-4aa6-8a41-3f4e69c76c82",
      "title": "Frontend Developer Interview",
      "industry": "Technology",
      "job_role": "Frontend Developer",
      "designation": "Software Engineer",
      "job_level": "Mid-level",
      "status": "active",
      "created_at": "2025-07-05T12:30:45Z",
      "participants": ["candidate1@example.com", "candidate2@example.com"],
      "questions": [
        {
          "id": "q1",
          "question": "Tell me about your experience with React?",
          "video_url": "https://presigned-url.example.com/video1.mp4?token=xyz",
          "audio_url": "https://presigned-url.example.com/audio1.mp3?token=xyz"
        },
        {
          "id": "q2",
          "question": "What are your strengths and weaknesses?",
          "video_url": "https://presigned-url.example.com/video2.mp4?token=xyz",
          "audio_url": "https://presigned-url.example.com/audio2.mp3?token=xyz"
        }
      ]
    },
    {
      "id": "bf45g821-6acd-8bb7-9c52-4f5e80c87d93",
      "title": "UX Designer Interview",
      "industry": "Healthcare",
      "job_role": "UX Designer",
      "designation": "UI/UX Designer",
      "job_level": "Senior",
      "status": "completed",
      "created_at": "2025-07-01T08:15:22Z",
      "participants": ["designer@example.com"],
      "questions": [
        {
          "id": "q3",
          "question": "Describe your design process.",
          "video_url": "https://presigned-url.example.com/video3.mp4?token=xyz",
          "audio_url": "https://presigned-url.example.com/audio3.mp3?token=xyz"
        }
      ]
    }
  ]
}
```

**Error Response:**

```json
{
  "success": false,
  "error": "Failed to get interviews"
}
```

### Get Interview Scores

Gets scores for a specific interview.

**Endpoint:** `GET /interview/:id/score`

**URL Parameters:**

- `id`: Interview ID (UUID format)

**Authentication:** Organization JWT token required

**Headers:**

- `Authorization`: `Bearer {token}`

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "att-123",
      "name": "John Doe",
      "email": "johndoe@example.com",
      "culture_fit_score": 85,
      "jd_cv_score": 90,
      "question_score": 78,
      "parameter_scores": [
        {
          "parameter": "Technical Knowledge",
          "score": 82
        },
        {
          "parameter": "Communication",
          "score": 75
        },
        {
          "parameter": "Problem Solving",
          "score": 88
        },
        {
          "parameter": "Teamwork",
          "score": 90
        },
        {
          "parameter": "Initiative",
          "score": 65
        }
      ],
      "video_urls": [
        "https://presigned-url.example.com/response1.mp4?token=xyz",
        "https://presigned-url.example.com/response2.mp4?token=xyz"
      ],
      "strength": "Strong technical knowledge and excellent problem-solving skills. Shows good initiative.",
      "areas_of_weakness": "Could improve communication skills and confidence in presentations.",
      "overall": "A strong candidate with good potential for the frontend developer role."
    }
  ]
}
```

**Error Response:**

```json
{
  "success": false,
  "error": "Failed to retrieve interview scores"
}
```

---

## Organization Management

### Get Organization Details

Gets details for the authenticated organization.

**Endpoint:** `GET /organization`

**Authentication:** Organization JWT token required

**Headers:**

- `Authorization`: `Bearer {token}`

**Response:**

```json
{
  "data": {
    "id": "org-12345",
    "name": "Tech Company Inc.",
    "email": "organization@example.com",
    "password": "",
    "profile_pic": "https://sainterview.in/logos/company.png"
  }
}
```

**Error Response:**

```json
{
  "error": "Organization not found"
}
```

---

## Attendee Management

### Get Attendees

Gets attendees for a specific interview.

**Endpoint:** `GET /attendee`

**Query Parameters:**

- `interview_id`: Interview ID (UUID format)

**Authentication:** Organization JWT token required

**Headers:**

- `Authorization`: `Bearer {token}`

**Response:**

```json
{
  "attendees": [
    {
      "id": "att-123",
      "email": "candidate1@example.com",
      "interview_id": "ae23f891-5dee-4aa6-8a41-3f4e69c76c82",
      "status": "invited",
      "valid": true
    },
    {
      "id": "att-456",
      "email": "candidate2@example.com",
      "interview_id": "ae23f891-5dee-4aa6-8a41-3f4e69c76c82",
      "status": "attended",
      "valid": true
    }
  ]
}
```

**Error Response:**

```json
{
  "error": "Failed to get attendees"
}
```

### Upload Response

Uploads an attendee's video and audio response to a question (legacy endpoint).

**Endpoint:** `POST /attendee/upload-response`

**Authentication:** Attendee JWT token required

**Headers:**

- `Authorization`: `Bearer {token}`
- `Content-Type`: `multipart/form-data`

**Form Data:**

- `interview_id`: Interview ID (UUID format)
- `question_id`: Question ID (UUID format)
- `audio`: Audio file (audio/webm format)
- `video`: Video file (video/webm format)

**Response:**

```json
{
  "message": "Uploaded successfully"
}
```

**Error Response:**

```json
{
  "error": "Failed to upload response"
}
```

### Submit Attendee Response

Submits an attendee's response to a question.

**Endpoint:** `POST /attendee/response`

**Authentication:** Attendee JWT token required

**Headers:**

- `Authorization`: `Bearer {token}`
- `Content-Type`: `multipart/form-data`

**Form Data:**

- `interview_id`: Interview ID (UUID format)
- `question_id`: Question ID (UUID format)
- `audio`: Audio file (audio/webm format)
- `video`: Video file (video/webm format)

**Response:**

```json
{
  "success": true,
  "message": "Response recorded successfully"
}
```

**Error Response:**

```json
{
  "success": false,
  "error": "Failed to record response"
}
```

### Upload Details

Uploads an attendee's CV and personal details.

**Endpoint:** `POST /attendee/details`

**Authentication:** Attendee JWT token required

**Headers:**

- `Authorization`: `Bearer {token}`
- `Content-Type`: `application/x-www-form-urlencoded`

**Form Data:**

- `name`: Full name (string)
- `cv`: CV text content (string)

**Response:**

```json
{
  "success": true,
  "message": "CV uploaded successfully",
  "data": {
    "name": "John Doe",
    "cv": "CV text content..."
  }
}
```

**Error Response:**

```json
{
  "success": false,
  "message": "Server error. Please try again later."
}
```

### Get Interview for Attendee

Gets interview details for an attendee (deprecated, use `/interview/:id` with attendee token).

**Endpoint:** `GET /attendee/interview/:id`

**URL Parameters:**

- `id`: Interview ID (UUID format)

**Authentication:** Attendee JWT token required

**Headers:**

- `Authorization`: `Bearer {token}`

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "ae23f891-5dee-4aa6-8a41-3f4e69c76c82",
    "title": "Frontend Developer Interview",
    "company_name": "Tech Company Inc.",
    "company_profile": "https://sainterview.in/logos/default.png",
    "thumbnail": "https://sainterview.in/thumbnails/ae23f891-5dee-4aa6-8a41-3f4e69c76c82.jpg",
    "designation": "Frontend Developer",
    "department": "Engineering",
    "industry": "Technology",
    "job_role": "Software Development",
    "job_level": "Mid-level",
    "avatar": {
      "id": 3,
      "thumbnail_path": "https://sainterview.in/avatars/3.png"
    },
    "questions": [
      {
        "id": "q1",
        "question": "Tell us about your experience with React?",
        "audio": "https://presigned-url.example.com/question1.mp3?token=xyz",
        "video": "https://presigned-url.example.com/question1.mp4?token=xyz",
        "order": 1
      },
      {
        "id": "q2",
        "question": "What are your strengths and weaknesses?",
        "audio": "https://presigned-url.example.com/question2.mp3?token=xyz",
        "video": "https://presigned-url.example.com/question2.mp4?token=xyz",
        "order": 2
      }
    ],
    "total_questions": 2,
    "start_time": "2025-07-10T10:00:00.000Z",
    "end_time": "2025-07-10T11:00:00.000Z",
    "status": "active",
    "opening_remarks": "Welcome to your interview! We're excited to learn more about you.",
    "closing_remarks": "Thank you for your time today. We'll be in touch soon."
  }
}
```

**Error Response:**

```json
{
  "success": false,
  "error": "Interview not found"
}
```

---

## Avatar Management

### Get Avatar

Gets avatar information.

**Endpoint:** `GET /avatar`

**Authentication:** None

**Response:**

```json
{
  "avatars": [
    {
      "id": 1,
      "thumbnail_path": "https://sainterview.in/avatars/1.png"
    },
    {
      "id": 2,
      "thumbnail_path": "https://sainterview.in/avatars/2.png"
    },
    {
      "id": 3,
      "thumbnail_path": "https://sainterview.in/avatars/3.png"
    }
  ]
}
```

**Error Response:**

```json
{
  "error": "Failed to get avatars"
}
```

---

## Recommended Testing Flow

1. **Organization Registration/Login**

   - Register or login to get an organization token

2. **Create Interview Preview**

   - Use organization token to create an interview preview

3. **Create Interview**

   - Create an actual interview from the preview

4. **Attendee Login**

   - Login as an attendee using the interview ID

5. **Upload Attendee Details**

   - Upload name and CV information

6. **Get Interview for Attendee**

   - Get interview details to see questions

7. **Submit Responses**

   - Submit responses for each question

8. **View Scores (Organization)**
   - Login as organization and view generated scores
