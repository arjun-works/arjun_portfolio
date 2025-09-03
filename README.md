# Personal Portfolio Website

A modern, responsive portfolio website built with React, Tailwind CSS, and advanced features including resume generation, admin panel, and content management.

## 🚀 Features

### Frontend & Design
- **React 18** with **Vite** for fast development
- **Tailwind CSS** for modern, responsive design
- **Framer Motion** for smooth animations and transitions
- **Dark/Light mode** toggle with system preference detection
- **Responsive design** optimized for all devices

### Content Management
- **JSON-based content** system (`content.json`)
- **Hidden admin panel** (`/admin`) for content editing
- **Real-time updates** when content changes
- **Secure authentication** with environment-based passcode

### Resume Generation
- **ATS-friendly resume** generated from portfolio data
- **PDF download** functionality using react-pdf
- **Print-optimized** layout with clean typography
- **Dynamic content** updates from the same data source

### Portfolio Sections
- **Hero section** with personal branding
- **Skills showcase** with categorized technologies
- **Projects gallery** with filtering and modal previews
- **Experience timeline** with detailed descriptions
- **Education & certifications** display
- **Contact form** with EmailJS integration

### Enhanced UX
- **Loading animations** and smooth transitions
- **Toast notifications** for user feedback
- **Error boundaries** and proper error handling
- **SEO optimized** with proper meta tags
- **Accessibility features** (ARIA labels, keyboard navigation)

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Forms**: React Hook Form
- **PDF Generation**: @react-pdf/renderer
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Email**: EmailJS (for contact form)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_ADMIN_PASSCODE=portfolio2024
   VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
   VITE_EMAILJS_USER_ID=your_emailjs_user_id
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📝 Content Management

### Updating Portfolio Content

1. **Direct JSON editing**: Modify `public/content.json` directly
2. **Admin panel**: Access `/admin` with your passcode to edit content through the UI

### Admin Panel

- **URL**: `/admin`
- **Default Passcode**: `portfolio2024` (change in `.env`)
- **Features**: 
  - Edit personal information
  - Manage skills categories
  - Add/edit/delete projects
  - Update experience and education
  - Real-time preview of changes

## 📄 Resume Generation

The portfolio automatically generates an ATS-friendly resume:

- **Access**: Click "Resume" in navigation or visit `/resume`
- **Features**: 
  - Clean, professional layout
  - ATS-optimized formatting
  - PDF download functionality
  - Print-friendly design
  - Dynamic content from portfolio data

## 🎨 Customization

### Styling
- **Colors**: Modify `tailwind.config.js` for custom color schemes
- **Fonts**: Update font imports in `index.css`
- **Animations**: Customize Framer Motion animations in components

### Content
- **Personal Info**: Update `public/content.json` with your information
- **Projects**: Add your projects with images, descriptions, and technologies
- **Experience**: Include your work history and achievements
- **Skills**: Organize your technical skills by category

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Connect your Git repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables in Netlify dashboard

### Deploy to Vercel
1. Connect your Git repository to Vercel
2. Vercel will automatically detect the build settings
3. Add environment variables in Vercel dashboard

## 📱 Features Overview

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark/Light mode toggle
- ✅ Smooth animations and transitions
- ✅ ATS-friendly PDF resume generation
- ✅ Admin panel for content management
- ✅ Contact form with validation
- ✅ Project filtering and modal previews
- ✅ SEO optimized
- ✅ Accessibility features
- ✅ Loading states and error handling

## 🔒 Security

- Admin access secured with passcode
- Input validation on all forms
- Environment variables for sensitive data
- XSS protection through React

## 📞 Support

For questions or issues, please create an issue in the repository or contact the developer.

---

Built with ❤️ using React, Tailwind CSS, and modern web technologies.
