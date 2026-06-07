# Greetje Douma Website - Customization Guide

Welcome! Your Next.js version of the Greetje Douma website is now running at `http://localhost:3000`. This guide explains how to customize the site for the site owner.

## Getting Started

To start the development server:
```bash
npm run dev
```

The site will be available at http://localhost:3000

## Site Structure

The site is organized into components in the `src/components/` folder:

```
src/
├── app/
│   ├── layout.tsx      # Global layout wrapper
│   ├── page.tsx        # Main page (imports and combines components)
│   └── globals.css     # Global styles
└── components/
    ├── Header.tsx          # Navigation header
    ├── HeroSection.tsx      # Main headline section
    ├── StatsSection.tsx     # Experience statistics
    ├── AboutSection.tsx     # About Greetje section
    ├── BenefitsSection.tsx  # Benefits of oervoeding
    ├── TestimonialsSection.tsx  # Client testimonials (carousel)
    ├── OervoedinSection.tsx     # What is oervoeding section
    ├── ServicesSection.tsx      # Services offered
    ├── FAQSection.tsx          # Frequently asked questions
    └── Footer.tsx              # Footer with contact info
```

## How to Customize

### 1. **Change Business Information**

**Contact Info & Address** - Edit `src/components/Footer.tsx`:
```tsx
<p>De Boek 15, 9251 NK, Burgum</p>
<a href="mailto:info@greetjedouma.nl">info@greetjedouma.nl</a>
<a href="tel:+31651867063">06 51 86 70 63</a>
```

### 2. **Update About Section**
Edit `src/components/AboutSection.tsx` to change:
- Greetje's bio and description
- Specializations list
- Photo or profile information

### 3. **Add/Edit Testimonials**
Edit `src/components/TestimonialsSection.tsx`:
```tsx
const testimonials = [
  {
    text: 'Your testimonial here',
    author: 'Client Name'
  },
  // Add more testimonials
];
```

### 4. **Modify FAQ Questions**
Edit `src/components/FAQSection.tsx`:
```tsx
const faqs = [
  {
    question: 'Your question?',
    answer: 'Your answer...'
  },
  // Add more FAQs
];
```

### 5. **Update Services/Benefits**
- **Benefits**: Edit `src/components/BenefitsSection.tsx`
- **Services**: Edit `src/components/ServicesSection.tsx`

### 6. **Change Colors**
The site uses Tailwind CSS with an emerald green color scheme. Key color classes:
- `bg-emerald-600` - Main button color
- `text-emerald-700` - Text highlights
- `border-emerald-200` - Borders

To change colors globally, edit the component files and replace `emerald` with another Tailwind color (e.g., `blue`, `green`, `indigo`).

### 7. **Update Navigation Links**
Edit `src/components/Header.tsx` to modify the navigation menu items and their anchor links.

## Styling System

The site uses **Tailwind CSS** for styling. All classes are applied inline in components. Key utilities:
- `py-20` = padding top/bottom
- `px-4` = padding left/right
- `text-lg` = font size
- `rounded-lg` = border radius
- `shadow-lg` = box shadow
- `transition` = smooth transitions

## Building for Production

When ready to deploy:

```bash
npm run build
npm run start
```

## File Locations to Edit

| What to Change | File |
|---|---|
| Logo/Brand Name | `src/components/Header.tsx` |
| Main Headline | `src/components/HeroSection.tsx` |
| About Text | `src/components/AboutSection.tsx` |
| Contact Info | `src/components/Footer.tsx` |
| Testimonials | `src/components/TestimonialsSection.tsx` |
| FAQs | `src/components/FAQSection.tsx` |
| Services List | `src/components/ServicesSection.tsx` |

## Tips for Customization

1. **Colors**: Use Tailwind color names (`emerald`, `blue`, `green`, etc.) and adjust opacity with `-400`, `-600`, `-700`
2. **Text Content**: All text is in Dutch (`nl`). Change as needed in each component.
3. **Sections**: You can reorder sections by moving their imports in `src/app/page.tsx`
4. **Hot Reload**: Changes save automatically when you edit files (dev server refreshes)
5. **Remove Sections**: Simply delete the import and component line in `src/app/page.tsx`

## Adding New Sections

To add a new section:

1. Create a new file: `src/components/MyNewSection.tsx`
2. Add the component (copy structure from another section)
3. Import it in `src/app/page.tsx`
4. Add it to the JSX in the `Home` function

## Questions?

For help with:
- **Styling**: Check [Tailwind CSS docs](https://tailwindcss.com)
- **React/Next.js**: Check [Next.js docs](https://nextjs.org/docs)
- **Components**: Look at existing components for examples

Happy customizing!
