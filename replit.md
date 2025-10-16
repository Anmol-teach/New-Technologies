# Future Tech Explorer

An interactive educational website showcasing three revolutionary technologies shaping tomorrow's world.

## Overview

This is a modern, single-page application that presents comprehensive information about:
- **6G Networks** - The future of internet connectivity
- **Quantum Computing** - Revolutionary computational power
- **Neural Interfaces** - Brain-computer interface technology

## Features

### Current Implementation
- **Hero Landing Page** - Engaging introduction with gradient backgrounds and call-to-action
- **Interactive Topic Cards** - Three beautifully designed cards with icons and descriptions
- **Detailed Topic Pages** - Comprehensive information including:
  - Overview of the technology
  - Key features grid
  - Detailed sections explaining different aspects
  - Future impact insights
- **Smooth Navigation** - Seamless transitions between views
- **Responsive Design** - Works perfectly on desktop and mobile
- **Dark Theme** - Modern dark mode with excellent contrast and visibility

### User Flow
1. Land on hero page with "Explore Technologies" button
2. View grid of three technology topics
3. Click any topic to see detailed information
4. Navigate back to explore other topics

## Technical Stack

### Frontend
- React with TypeScript
- Wouter for routing
- Tailwind CSS for styling
- Shadcn UI components
- Lucide React icons
- Framer Motion ready for animations

### Architecture
- Pure frontend application (no database needed)
- Static content stored in `client/src/lib/topicData.ts`
- Component-based architecture
- Client-side state management

## Project Structure

```
client/src/
├── components/
│   ├── HeroSection.tsx       # Landing page component
│   ├── TopicsGrid.tsx         # Three topic cards grid
│   ├── TopicCard.tsx          # Individual topic card
│   ├── TopicDetail.tsx        # Detailed topic view
│   └── ui/                    # Shadcn components
├── lib/
│   └── topicData.ts           # All topic content and data
├── pages/
│   └── Home.tsx               # Main page with view switching
└── App.tsx                    # Route configuration
```

## Design Guidelines

- **Color Scheme**: Dark theme with purple (#A78BFA) and cyan accents
- **Typography**: Inter for body, Space Grotesk for headings
- **Icons**: Lucide React (Radio, Atom, Brain symbols)
- **Spacing**: Consistent padding and gaps throughout
- **Interactions**: Smooth hover effects and transitions

## Running the Project

The application runs on port 5000:
```bash
npm run dev
```

## Content

All educational content is comprehensive and informative:
- Each technology has 4+ detailed sections
- 6 key features highlighted per topic
- Real information about emerging technologies
- Future impact discussions

## Notes

- This is a static informational website - no backend or database required
- All content is predefined and doesn't change based on user input
- Perfect for educational purposes or as a technology showcase
- Easily expandable by adding more topics to topicData.ts
