# FitCRM - Simple Client Manager for Fitness Programs

## Project Description
FitCRM is a lightweight, frontend-only Customer Relationship Management (CRM) web application designed specifically for fitness professionals including instructors, personal trainers, and small gym owners. The application helps manage basic client information and track fitness goals without the need for a backend server.

## Features
- **Client Management**: Add, edit, delete, and view client information
- **Data Persistence**: All client data is stored locally using browser localStorage
- **Search Functionality**: Quickly find clients by name, email, or other attributes
- **Client Details View**: Comprehensive view of individual client information including:
  - Personal information (name, email, phone)
  - Fitness goals
  - Membership start date
  - Training history
  - Suggested exercises for next session
- **Exercise Integration**: Fetches workout suggestions from the Wger REST API
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Form Validation**: Email format validation and required field checks

## Tech Stack
- **HTML5**: Structure and semantic markup
- **CSS3**: Styling with Flexbox and Grid layouts
- **JavaScript (ES6+)**: Client-side functionality and localStorage management
- **Wger REST API**: Exercise database integration
- **No Backend Required**: Pure frontend application

## File Structure
```
fitcrm/
├── index.html          # Client registration form (Page 1)
├── page2.html          # Client list view (Page 2)
├── page3.html          # Individual client details (Page 3)
├── css/
│   └── styles.css      # All styling including responsive design
├── js/
│   └── main.js         # Application logic and localStorage handling
├── assets/
│   └── website.png     # Application images
└── README.md           # This file
```

## Installation & Setup

### Local Development
1. Clone or download this repository
2. Open the `index.html` file in a modern web browser
3. No build process or dependencies required!

### Using a Local Server (Optional)
If you prefer to use a local server:

```bash
# Using Python 3
cd fitcrm
python -m http.server 8000

# Using Node.js (http-server)
npx http-server -p 8000

# Then visit http://localhost:8000
```

## Deployment

### Option 1: GitHub Pages
1. Create a GitHub repository
2. Push your code to the repository
3. Go to Settings → Pages
4. Select your branch (usually `main`) as the source
5. Your site will be live at `https://yourusername.github.io/repository-name`

### Option 2: Netlify
1. Sign up at [Netlify](https://www.netlify.com/)
2. Drag and drop the `fitcrm` folder to Netlify
3. Your site will be deployed instantly with a custom URL

### Option 3: Vercel
1. Sign up at [Vercel](https://vercel.com/)
2. Import your GitHub repository or upload the project
3. Deploy with one click

## Usage Guide

### Adding a Client
1. Navigate to the home page (index.html)
2. Fill in all required fields:
   - Full Name
   - Age
   - Gender
   - Email (must be valid format)
   - Phone Number
   - Fitness Goal
   - Start Date
3. Click "Add Client"
4. Client will be saved to localStorage and you'll be redirected to the client list

### Viewing Clients
1. Go to "Client List" page
2. All clients are displayed in a searchable table
3. Use the search bar to filter clients by any attribute
4. Click on any row to view detailed client information

### Editing a Client
1. In the client list, click the "Edit" button for the desired client
2. Update information in the prompts
3. Changes are saved automatically to localStorage

### Deleting a Client
1. In the client list, click the "Delete" button
2. Confirm the deletion
3. Client will be permanently removed from localStorage

### Viewing Client Details
1. Click on any client row in the list
2. View comprehensive information including:
   - Personal details
   - Training history
   - 5 suggested exercises from Wger API for the next session

## Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+
- Opera 47+

## API Integration
This project uses the [Wger Workout Manager API](https://wger.de/en/software/api) to fetch exercise suggestions. The API is free and doesn't require authentication for basic queries.

## Known Limitations
- Data is stored locally in the browser (not synced across devices)
- Clearing browser data will delete all client information
- No user authentication or multi-user support
- Limited to ~5-10MB of storage depending on browser

## Future Enhancements
- Export/import client data (JSON, CSV)
- Offline support with Service Workers
- Client photo uploads
- Progress tracking with charts
- Workout plan builder
- Email notifications

## License
This project is open source and available for educational purposes.

## Credits
- Exercise data provided by [Wger Workout Manager](https://wger.de/)
- Developed for CSCE 4502 - Design of Web-based Systems (Fall 2025)
- The American University in Cairo

## Support
For issues or questions, please open an issue in the repository or contact the development team.

---
**Note**: This is a frontend-only application. All data is stored locally in your browser using localStorage. Make sure to backup your data regularly.
