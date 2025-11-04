# 9AM Consulting Website

A professional website for 9AM Consulting, a consultancy specializing in AI and technology transformation for mid-market companies ($10-50M).

## Features

- **Professional Design**: Modern, sophisticated UI targeting mid-market businesses
- **Comprehensive Services**: Expanded service offerings including:
  - AI Strategy & Implementation
  - Technology Transformation
  - Security & Governance
  - Change Management
  - Internal Capability Building
- **Interactive Tools**:
  - Value Driver Survey (6 questions)
  - Transformation Assessment (3 questions)
- **Advisory Team Section**: Showcases expertise across multiple domains
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## Technology Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library (optional)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
/
├── app/
│   ├── layout.tsx          # Root layout with navigation and footer
│   ├── page.tsx            # Homepage
│   ├── services/
│   │   └── page.tsx        # Detailed services page
│   └── globals.css         # Global styles
├── components/
│   ├── Navigation.tsx      # Site navigation
│   ├── Footer.tsx          # Site footer
│   ├── Hero.tsx            # Homepage hero section
│   ├── ServicesOverview.tsx # Services overview on homepage
│   ├── ServicesDetail.tsx  # Full services listing
│   ├── About.tsx           # About section with tabs
│   ├── AdvisoryTeam.tsx   # Team member showcase
│   ├── TransformationAssessment.tsx # Interactive assessment tool
│   ├── ValueDriverSurvey.tsx # Interactive survey tool
│   └── CTASection.tsx      # Call-to-action section
└── 9am-consulting-content-export.tar/
    └── [Original markdown content files]
```

## Key Enhancements Over Original Content

1. **Expanded Services**: Added three new service offerings:
   - AI Security Implementation
   - Change Management Excellence
   - Enhanced descriptions for existing services

2. **Advisory Team**: Created comprehensive team section showcasing:
   - Principal (Roy Anderson)
   - Security & Compliance Advisor
   - Change Management Advisor
   - Technology Strategy Advisor

3. **Professional Design**: 
   - Modern color scheme (navy blue and gold accents)
   - Sophisticated typography
   - Smooth animations and transitions
   - Professional card-based layouts

4. **Target Market Focus**: 
   - Content tailored for $10-50M businesses
   - Emphasis on organizations without sophisticated IT departments
   - Clear value propositions for mid-market companies

5. **Interactive Tools**: 
   - Client-side only assessments (privacy-focused)
   - Modern modal interfaces
   - Personalized recommendations

## Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme:
- `primary`: Gold/amber colors for accents
- `navy`: Navy blue for primary content

### Content

- Service details: `components/ServicesDetail.tsx`
- Team members: `components/AdvisoryTeam.tsx`
- About content: `components/About.tsx`

## Deployment

This site can be deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any static hosting service

For Vercel:
```bash
npm install -g vercel
vercel
```

## License

Private - 9AM Consulting

