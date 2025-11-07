# Contact Form Application

A responsive single-page React application with a contact form integrated with the EZ Labs API.

## Features

- Responsive design for multiple screen sizes:
  - 480p (Mobile View)
  - 720p
  - 1080p
  - 2732x2048 (iPad)
  - 1440x823 (MacBook)
- Form validation:
  - Empty field validation
  - Email format validation
- API integration with POST request to contact-us endpoint
- Success message display on form submission

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## API Endpoint

- **URL**: `https://vernanbackend.ezlab.in/api/contact-us/`
- **Method**: POST
- **Content-Type**: application/json

### Request Body
```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "message": "string"
}
```

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

