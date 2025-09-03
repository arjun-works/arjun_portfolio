# Portfolio Website Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview
This is a modern React portfolio website built with:
- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS with custom animations
- **Animations**: Framer Motion for smooth transitions
- **PDF Generation**: @react-pdf/renderer for ATS-friendly resume
- **Routing**: React Router for navigation
- **Forms**: React Hook Form for contact and admin forms
- **Icons**: Lucide React for consistent iconography
- **Notifications**: React Hot Toast for user feedback

## Key Features
1. **Responsive Design**: Mobile-first approach with Tailwind CSS
2. **Dark Mode**: Toggle between light and dark themes
3. **Content Management**: JSON-based content system with admin panel
4. **Resume Generation**: PDF resume with ATS-friendly formatting
5. **Contact Form**: EmailJS integration for contact functionality
6. **Admin Panel**: Protected route for content editing
7. **Smooth Animations**: Framer Motion for enhanced UX

## Architecture
- **Content Source**: All data comes from `public/content.json`
- **Components**: Modular component structure in `src/components/`
- **Hooks**: Custom hooks for content management and theme switching
- **Admin System**: Secure admin panel with passcode authentication

## Code Style Guidelines
- Use functional components with hooks
- Implement proper TypeScript-like prop validation
- Follow Tailwind CSS utility-first approach
- Use semantic HTML elements for accessibility
- Implement loading states and error handling
- Add proper ARIA labels and keyboard navigation

## Component Structure
```
src/
├── components/
│   ├── Header.jsx          # Navigation with dark mode toggle
│   ├── Hero.jsx            # Landing section with personal info
│   ├── Skills.jsx          # Skills showcase with animations
│   ├── Projects.jsx        # Project portfolio with filtering
│   ├── Experience.jsx      # Work experience timeline
│   ├── Education.jsx       # Education and certifications
│   ├── Contact.jsx         # Contact form with validation
│   ├── Footer.jsx          # Footer with social links
│   ├── LoadingScreen.jsx   # Initial loading animation
│   ├── Resume/
│   │   └── Resume.jsx      # PDF resume generator
│   └── Admin/
│       ├── Admin.jsx       # Admin login page
│       └── AdminDashboard.jsx # Content management interface
├── hooks/
│   ├── useContent.js       # Content fetching and management
│   └── useDarkMode.js      # Dark mode state management
└── App.jsx                 # Main application with routing
```

## Environment Variables
- `VITE_ADMIN_PASSCODE`: Admin panel access code
- `VITE_EMAILJS_SERVICE_ID`: EmailJS service configuration
- `VITE_EMAILJS_TEMPLATE_ID`: EmailJS template configuration
- `VITE_EMAILJS_USER_ID`: EmailJS user configuration

## Best Practices
1. **Performance**: Use lazy loading and code splitting
2. **SEO**: Implement proper meta tags and structured data
3. **Accessibility**: Ensure WCAG compliance
4. **Security**: Hash admin passcode, validate inputs
5. **UX**: Provide loading states and error feedback
6. **Responsive**: Test on multiple device sizes
7. **Animations**: Use meaningful animations that enhance UX

## Content Management
- All portfolio content is stored in `public/content.json`
- Admin panel allows CRUD operations on content
- Changes are reflected immediately in the portfolio
- Resume is generated dynamically from the same data

## Deployment Notes
- Configure environment variables for production
- Set up EmailJS for contact form functionality
- Ensure proper routing for SPA deployment
- Test admin panel security measures

When working on this project, prioritize:
1. Component reusability and maintainability
2. Responsive design and cross-browser compatibility
3. Performance optimization and fast loading times
4. User experience and smooth interactions
5. Clean, readable, and well-documented code
