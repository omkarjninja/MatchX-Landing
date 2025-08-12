# MatchX Landing Page

A modern, responsive landing page for MatchX - a revolutionary dating app concept with a nightly Dating Room for real conversations.

## 🚀 Features

- **Modern Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Responsive design** that works on all devices
- **Dark/Light theme toggle**
- **Waitlist signup form**
- **Bumble-inspired design** with MatchX branding
- **Optimized images** from Unsplash
- **SEO optimized** with proper metadata

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Inter & Outfit (Google Fonts)
- **Icons**: Font Awesome 6
- **Images**: Unsplash

## 📁 Project Structure

```
matchx-landing-page/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles & Tailwind
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Home page component
├── components/             # React components
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Hero section
│   ├── WaitlistSignup.tsx # Email signup form
│   ├── Features.tsx       # Features section
│   ├── DatingRoom.tsx     # Dating room explanation
│   ├── Rules.tsx          # App rules
│   ├── HowItWorks.tsx     # 4-step process
│   ├── WhyItWorks.tsx     # Value proposition
│   ├── NotJustForDating.tsx # Use cases
│   ├── CTA.tsx            # Call-to-action
│   └── Footer.tsx         # Footer with social links
├── package.json           # Dependencies & scripts
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
├── next.config.js         # Next.js configuration
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd matchx-landing-page
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization

### Colors
The color scheme is defined in `tailwind.config.js`:
- Primary: `#FF3C69` (Pink)
- Secondary: `#FF6B9D` (Light Pink)
- Accent: `#FF9A8B` (Coral)
- Dark: `#2E0F3F` (Purple)

### Content
- Update text content in individual component files
- Modify images by changing URLs in component files
- Adjust styling using Tailwind classes

### Waitlist Form
The waitlist signup form is in `components/WaitlistSignup.tsx`. Currently it logs emails to console - you'll need to integrate with your backend service.

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Use `npm run build` and deploy the `out` folder
- **AWS S3**: Build and upload static files
- **Custom Server**: Use `npm run build` and `npm run start`

## 📧 Waitlist Integration

To connect the waitlist form to your backend:

1. **Update the form submission** in `components/WaitlistSignup.tsx`
2. **Add your API endpoint** for email collection
3. **Implement email validation** and storage
4. **Add success/error handling**

Example:
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  
  try {
    const response = await fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    })
    
    if (response.ok) {
      setIsSubmitted(true)
      setEmail('')
    }
  } catch (error) {
    console.error('Error submitting email:', error)
  }
}
```

## 🔧 Development

### Adding New Components
1. Create a new `.tsx` file in the `components/` folder
2. Export as default component
3. Import and use in `app/page.tsx`

### Styling
- Use Tailwind CSS classes for styling
- Custom CSS can be added to `app/globals.css`
- Component-specific styles can be added inline or in the component file

### Images
- Current images are from Unsplash
- Replace with your own images by updating URLs
- Consider using Next.js Image component for optimization

## 📄 License

This project is private and proprietary to MatchX.

## 🤝 Contributing

This is a private project. Please contact the development team for any suggestions or improvements.

---

Built with ❤️ for MatchX
