# Assessment Email Sender

A full-stack application that allows you to upload a CSV file containing employee data and automatically send assessment invitation emails to all employees. The emails are sent from the Neo agent asking employees to book their assessment slots via Calendly.

## Project Structure

```
bot_c/
├── backend/          # Express.js API server
│   ├── routes/       # API routes
│   ├── utils/        # Utility functions (CSV parsing, email service)
│   ├── server.js     # Express server entry point
│   ├── package.json  # Backend dependencies
│   └── .env.example  # Environment variables template
│
├── frontend/         # React application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── App.js       # Main App component
│   │   └── index.js     # React entry point
│   ├── public/          # Static files
│   └── package.json     # Frontend dependencies
│
└── README.md         # This file
```

## Features

- **CSV File Upload**: Upload employee data in CSV format
- **Email Validation**: Validates CSV format (requires `name` and `email` columns)
- **Bulk Email Sending**: Sends personalized assessment emails to all employees
- **Error Handling**: Shows detailed success/failure reports
- **Neo Agent Integration**: Emails are sent from the Neo agent
- **Calendly Placeholder**: Ready for Calendly integration (update the link in `.env`)
- **Beautiful UI**: Modern, responsive web interface

## Technology Stack

### Backend
- **Node.js** with **Express.js**
- **Multer** for file uploads
- **csv-parser** for CSV parsing
- **Nodemailer** for email sending
- **CORS** for cross-origin requests

### Frontend
- **React 18**
- **CSS3** for styling
- **Fetch API** for HTTP requests

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Gmail account (or other email service)

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   ```bash
   cp .env.example .env
   ```

4. **Configure email settings in `.env`**
   ```
   PORT=5000
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   EMAIL_FROM_NAME=Neo Agent
   EMAIL_FROM_ADDRESS=your-email@gmail.com
   CALENDLY_LINK=https://calendly.com/your-link
   ```

   **For Gmail:**
   - Enable 2-step verification
   - Generate an [App Password](https://myaccount.google.com/apppasswords)
   - Use the 16-character app password in `EMAIL_PASSWORD`

5. **Start the server**
   - Development (with auto-reload):
     ```bash
     npm run dev
     ```
   - Production:
     ```bash
     npm start
     ```

   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory** (in a new terminal)
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

   The app will open at `http://localhost:3000`

## Usage

1. **Prepare CSV file** with the following format:
   ```csv
   name,email
   John Doe,john@example.com
   Jane Smith,jane@example.com
   Bob Johnson,bob@example.com
   ```

2. **Upload CSV file**
   - Go to the web interface at `http://localhost:3000`
   - Click the upload area to select your CSV file
   - The file will be validated

3. **Send emails**
   - Click the "Send Assessment Emails" button
   - The application will process the file and send emails to all employees
   - A summary report will show successes and failures

## Email Template

The email template is professional and includes:
- Personalized greeting with employee name
- Clear call-to-action to book assessment slot
- Calendly link (configure in `.env`)
- Signature from Neo Agent

Example email content:
```
Hello [Employee Name],

We are inviting you to participate in our learning assessment program.

Please book your assessment slot by visiting the link below:
[Book Your Assessment Button]

If you have any questions, please contact us.

Best regards,
Neo Agent
```

## API Endpoints

### POST `/api/upload/send-emails`
Upload CSV file and send emails to all employees.

**Request:**
- Content-Type: `multipart/form-data`
- Body: `file` (CSV file)

**Response Success (200):**
```json
{
  "success": true,
  "message": "Emails sent successfully to 20 employees. 0 failed.",
  "total": 20,
  "successCount": 20,
  "failureCount": 0,
  "details": [
    {
      "success": true,
      "email": "john@example.com"
    }
  ]
}
```

**Response Error:**
```json
{
  "error": "Error message"
}
```

### GET `/api/health`
Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Backend server port | `5000` |
| `EMAIL_HOST` | SMTP server hostname | `smtp.gmail.com` |
| `EMAIL_PORT` | SMTP server port | `587` |
| `EMAIL_USER` | Email account username | `your-email@gmail.com` |
| `EMAIL_PASSWORD` | Email account password/app password | `xxxx xxxx xxxx xxxx` |
| `EMAIL_FROM_NAME` | Sender name in emails | `Neo Agent` |
| `EMAIL_FROM_ADDRESS` | Sender email address | `your-email@gmail.com` |
| `CALENDLY_LINK` | Calendly booking link | `https://calendly.com/your-link` |

## Error Handling

The application provides detailed error messages for:
- Invalid CSV format (missing required columns)
- Failed email deliveries
- File upload issues
- Network errors

## Future Enhancements

- [ ] Direct Calendly integration instead of manual link
- [ ] Email templates customization
- [ ] Retry failed emails
- [ ] Email history/logs
- [ ] Employee response tracking
- [ ] Multiple email provider support
- [ ] Scheduled email sending

## Troubleshooting

### Emails not sending
- Check `.env` configuration
- Verify email credentials
- For Gmail: ensure app password is generated (not regular password)
- Check backend console for error messages

### CORS errors
- Ensure backend is running on port 5000
- Verify `frontend` package.json has `"proxy": "http://localhost:5000"`

### CSV parsing errors
- Ensure CSV has `name` and `email` columns
- No spaces in column headers (name should be exactly "name", not "Name" or " name ")
- Email addresses should be valid format

## Support

For issues or questions, check the error messages displayed in the UI or backend console logs.

## License

MIT