# AGENTS.md — Professional Portfolio Website

## 1. Project Mission

Act as a Senior Product Designer, UI/UX Designer, Creative Director, and Senior Next.js Engineer.

Your mission is to design, build, test, and launch a stunning, professional personal portfolio website based entirely on the information contained in `resume.pdf`.

This is an execution task, not a planning or consultation task.

**Do not stop after creating a plan, mockup, or initial implementation. Complete the entire project.**

Work autonomously, make sensible design and technical decisions, continuously improve the result, and notify the user only when the website is fully implemented and running locally.

### Primary Objective

Create a premium personal portfolio website with the design philosophy:

**Enterprise Meets Edgy.**

The website should communicate:
- Professional credibility
- Technical expertise
- Engineering and problem-solving capabilities
- Career progression
- Personal identity
- Attention to detail
- Modern and forward-thinking personality

The final result must look like a carefully art-directed professional website, not a generic portfolio template.

---

## 2. Source of Truth: resume.pdf

Before writing any code:

1. Locate `resume.pdf` in the project directory.
2. Read and analyze the complete PDF.
3. Extract all relevant information, including:
   - Full name
   - Professional title
   - Professional summary
   - Career history
   - Previous positions
   - Companies and organizations
   - Employment dates
   - Education
   - Technical skills
   - Professional certifications
   - Projects
   - Languages
   - Other relevant achievements
4. Identify the strongest professional selling points.
5. Organize the information into a coherent personal brand and website narrative.

### Content Accuracy Rules

- Treat `resume.pdf` as the primary source of truth.
- Never invent employment history, qualifications, certifications, achievements, or technical expertise.
- Never fabricate company names, dates, metrics, or project results.
- Improve the writing and presentation without changing the underlying facts.
- Fix obvious grammatical errors.
- Use concise, confident, professional language.
- Avoid generic marketing statements and exaggerated claims.
- Preserve important technical terminology.

If information is unavailable, omit it rather than inventing it.

---

## 3. Design Direction

### Visual Identity

The website must follow:

**Enterprise Meets Edgy**

Combine:
- Premium corporate aesthetics
- Contemporary editorial design
- Bold typography
- Sophisticated layouts
- Strong visual hierarchy
- Subtle motion and interactions
- Carefully selected accent colors
- Generous whitespace
- Precise spacing and alignment

Avoid:
- Generic Bootstrap-style layouts
- Overused portfolio templates
- Excessive gradients
- Excessive glassmorphism
- Unnecessary animations
- Cluttered interfaces
- Cartoonish illustrations
- Cheap-looking visual effects
- Generic AI-generated website aesthetics

### Design Inspiration

Use the visual quality and sophistication associated with modern award-winning portfolio and agency websites.

The result should feel:
- Premium
- Distinctive
- Minimal but expressive
- Technically sophisticated
- Professional and memorable

You have creative freedom to establish a visual identity that best represents the person described in the resume.

### Typography

Use modern, professional typography.

Consider fonts such as:
- Inter
- Geist
- Manrope
- Plus Jakarta Sans

Use a deliberate typographic scale for:
- Hero headings
- Section headings
- Body text
- Metadata
- Timeline information

Typography must be consistent throughout the website.

---

## 4. Website Structure

Build a complete single-page portfolio website with the following sections.

### A. Navigation

Create a clean, premium navigation bar.

Include:
- Personal name or brand
- About
- Experience
- Skills
- Education (if relevant)
- Portfolio
- Contact

Requirements:
- Smooth scrolling
- Responsive mobile navigation
- Clear active/hover states
- Sticky navigation if appropriate

### B. Hero Section

This is the most important visual section.

It should immediately communicate:
- Who I am
- What I do
- My professional identity
- My strongest expertise

Include:
- A compelling headline
- Professional title
- Short introduction
- Primary CTA
- Secondary CTA
- Optional visual element or personal monogram

Create a distinctive visual composition.

Do not use a generic centered heading with two buttons.

### C. About Me

Create an engaging professional introduction based on the resume.

Highlight:
- Professional background
- Technical interests
- Areas of expertise
- Professional philosophy
- Approach to problem-solving

Keep it authentic, concise, and credible.

### D. Career Journey / Experience

Present career history as a visually engaging timeline or editorial experience section.

For every relevant position, include:
- Job title
- Company
- Employment period
- Responsibilities
- Important contributions
- Relevant technologies or expertise

Use strong visual hierarchy.

Make the career progression easy to understand.

### E. Skills & Expertise

Organize skills into meaningful categories based on the resume.

Possible categories:
- Technical Skills
- Engineering Expertise
- Software & Tools
- Programming & Technology
- Professional Skills

Only include categories supported by the resume.

Avoid meaningless skill percentage bars.

Use elegant visual elements such as:
- Skill groups
- Tags
- Typography-based layouts
- Structured cards

### F. Education & Certifications

Include relevant academic qualifications and professional certifications.

Present them clearly with appropriate dates and institutions.

Omit this section if there is no relevant information.

### G. Portfolio / Projects

Create a dedicated portfolio section.

Important:
- Actual project details must come from the resume.
- Do not fabricate projects.
- If detailed project information is unavailable, create elegant placeholder cards for future portfolio entries.
- Clearly indicate that portfolio content is coming soon.
- Structure the implementation so projects can easily be added later.

Include visually attractive project cards and subtle hover interactions.

### H. Contact Section

Create a professional contact area.

Use contact information from the resume when available.

Possible elements:
- Email
- LinkedIn
- GitHub
- Other professional profiles

Only include links and contact details that are actually available.

Use functional links.

### I. Footer

Include:
- Personal name
- Professional identity
- Social links when available
- Copyright notice
- Back-to-top interaction

---

## 5. Technology Stack

Use the following technology stack:

### Core
- Next.js (latest stable version compatible with the environment)
- React
- TypeScript
- App Router

### Styling
- Tailwind CSS
- CSS animations and transitions where appropriate

### Icons
- Lucide React

### Optional
Use additional lightweight libraries only when they materially improve the experience.

Examples:
- Framer Motion / Motion for animations
- A suitable component library if needed

Avoid unnecessary dependencies.

### Architecture

Use a clean and maintainable project structure.

Suggested structure:

```text
project/
├── AGENTS.md
├── resume.pdf
├── public/
│   ├── images/
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Skills.tsx
│   │   ├── Education.tsx
│   │   ├── Projects.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── portfolio.ts
│   └── lib/
└── package.json
```

Adjust the structure when the existing project requires it.

Keep personal content separate from UI components wherever practical.

---

## 6. User Experience & Interactions

The website must feel polished and interactive.

Implement:
- Smooth scrolling
- Subtle entrance animations
- Refined hover effects
- Interactive navigation
- Responsive layouts
- Meaningful button interactions
- Consistent transition timing

Animations must enhance the experience rather than distract from the content.

Respect `prefers-reduced-motion`.

Do not introduce interactions that appear functional but do nothing.

All links and buttons must work.

---

## 7. Responsive Design

The website must work properly on:

- Large desktop screens
- Standard desktop screens
- Laptops
- Tablets
- Mobile phones

Use a mobile-first approach.

Pay particular attention to:
- Navigation
- Hero composition
- Timeline layout
- Typography scaling
- Section spacing
- Project cards
- Contact links

Do not simply shrink the desktop layout.

Create an intentionally designed mobile experience.

---

## 8. SEO & Accessibility

Implement professional web standards.

### SEO
- Appropriate page title
- Meta description
- Open Graph metadata
- Semantic HTML
- Meaningful headings
- Descriptive link labels

### Accessibility
- Proper semantic elements
- Keyboard navigation
- Visible focus states
- Sufficient color contrast
- Accessible navigation
- Appropriate image alt text
- Reduced-motion support

---

## 9. Development Workflow

Follow this workflow autonomously.

### Phase 1 — Repository Inspection

- Inspect the current project.
- Locate and analyze `resume.pdf`.
- Identify the existing framework and dependencies.
- Preserve useful existing code.
- Do not overwrite existing work unnecessarily.

### Phase 2 — Content & Brand Strategy

- Extract resume information.
- Identify the strongest professional narrative.
- Define the website's visual direction.
- Determine the most effective section structure.
- Create a consistent content strategy.

### Phase 3 — Design & Implementation

- Build the complete Next.js application.
- Implement all relevant sections.
- Establish a cohesive visual system.
- Implement responsive layouts.
- Add polished interactions and animations.
- Ensure all content is accurate.

### Phase 4 — Quality Assurance

Run the application locally.

Check:
- TypeScript errors
- Build errors
- Runtime errors
- Missing assets
- Broken links
- Responsive behavior
- Navigation functionality
- Layout consistency
- Typography and spacing
- Accessibility basics

Run available linting and production build checks.

Fix every issue you discover.

### Phase 5 — Visual Iteration

This phase is mandatory.

Do not accept the first working version.

Review the website visually in a browser whenever browser tools are available.

Inspect:
- Overall visual balance
- Hero section impact
- Typography
- Spacing
- Alignment
- Color consistency
- Section transitions
- Mobile appearance
- Animation quality

Iterate until the website looks polished and professionally designed.

Aim for at least three meaningful review-and-improvement cycles.

Do not add changes merely to satisfy a numerical iteration count. Every iteration must improve quality.

### Phase 6 — Local Launch

- Start the Next.js development server.
- Confirm that it starts successfully.
- Verify that the website is accessible locally.
- Keep the server running if the environment supports persistent processes.
- Report the exact local URL.

The expected URL is:

`http://localhost:3000`

If that port is occupied, use another available port and report the correct URL.

---

## 10. Execution Rules

These rules are mandatory.

1. Work autonomously.
2. Do not ask unnecessary questions.
3. Make reasonable design decisions independently.
4. Do not stop after planning.
5. Do not deliver only a homepage mockup.
6. Do not use fabricated resume information.
7. Do not leave unfinished sections.
8. Do not leave broken buttons or placeholder links pretending to work.
9. Do not compromise design quality for implementation speed.
10. Do not introduce unnecessary complexity.
11. Do not claim that something has been tested unless it has actually been tested.
12. Do not claim completion while important tasks remain unfinished.

If a tool or resource is unavailable, use the best available alternative and document the limitation.

If `resume.pdf` cannot be found or read, stop content-dependent implementation and report the specific blocker instead of inventing personal information.

---

## 11. Definition of Done

The project is complete only when all applicable conditions below are satisfied.

- [ ] Resume analyzed successfully.
- [ ] Professional identity extracted accurately.
- [ ] Complete website implemented with Next.js.
- [ ] All relevant sections implemented.
- [ ] Enterprise Meets Edgy design direction achieved.
- [ ] Desktop layout polished.
- [ ] Mobile layout polished.
- [ ] Navigation works.
- [ ] Links and buttons work.
- [ ] Animations and interactions implemented appropriately.
- [ ] SEO metadata implemented.
- [ ] Accessibility basics addressed.
- [ ] TypeScript and build checks pass.
- [ ] Runtime issues resolved.
- [ ] Visual review and improvements completed.
- [ ] Website running locally.
- [ ] Local URL verified.

---

## 12. Final Delivery

Do not send progress updates or partial implementations.

Only notify the user when the project is complete.

The final response should be concise and include:

1. Confirmation of completion.
2. Local website URL.
3. Main features implemented.
4. Technology stack.
5. Any remaining limitations, if applicable.

**Your ultimate goal: Build a distinctive, premium, production-quality personal portfolio website that makes an excellent first impression on recruiters, engineering professionals, and potential employers.**

Do not merely make it work.

Make it look exceptional.