# AI Resume Generator

A modern, AI-powered resume generator built with Next.js, TypeScript, and LaTeX. Create professional resumes with LaTeX templates and export them as high-quality PDFs using DynamicDocs API.

## Features

- 📝 **Comprehensive Form**: Collect personal info, work experience, education, skills, projects, and certifications
- 📄 **LaTeX Templates**: Professional LaTeX-based resume templates with consistent typography
- 👁️ **Live Preview**: Preview your LaTeX source code before downloading
- 📄 **PDF Export**: Generate high-quality PDFs using DynamicDocs API or local LaTeX compilation
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- ⚡ **Fast & Modern**: Built with Next.js 15 and TypeScript

## Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS
- **PDF Generation**: DynamicDocs API (LaTeX to PDF)
- **Templates**: LaTeX with Handlebars-style templating
- **Form Handling**: React Hook Form
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- DynamicDocs API key (get one at [dynamicdocs.com](https://dynamicdocs.com/)) OR local LaTeX installation

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd resume
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   DYNAMICDOCS_API_KEY=your_dynamicdocs_api_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Fill out the form**: Complete all sections of the resume form
   - Personal Information
   - Work Experience
   - Education
   - Skills
   - Projects
   - Certifications
   - Preferences (style, color scheme, etc.)

2. **Preview your resume**: Click "Preview Resume" to see the LaTeX source code

3. **Download PDF**: Click "Download PDF" to generate and download your resume as a PDF

## API Endpoints

### POST `/api/generate-pdf`
Generates a PDF from resume data.

**Request Body:**
```json
{
  "resumeData": {
    "personalInfo": { ... },
    "workExperience": [ ... ],
    "education": [ ... ],
    "skills": [ ... ],
    "projects": [ ... ],
    "certifications": [ ... ],
    "preferences": { ... }
  }
}
```

### POST `/api/generate-latex`
Generates LaTeX source code from resume data.

**Request Body:**
```json
{
  "resumeData": { ... }
}
```

## Resume Templates

### LaTeX Template
- Professional typography and formatting
- ATS-friendly layout
- Consistent spacing and margins
- Print-ready output
- Based on the popular resume template from [sb2nov/resume](https://github.com/sb2nov/resume)

## Customization

### Adding New Templates
1. Create a new LaTeX template in `src/templates/`
2. Update the `TemplateEngine` class to handle the new template
3. Add the template option to the preferences form

### Modifying Styles
- Templates use LaTeX with Handlebars-style templating
- LaTeX packages and formatting are defined in the template
- Professional typography is handled by LaTeX

## LaTeX Integration

This project uses LaTeX for PDF generation, which provides:
- Professional typography and formatting
- ATS-friendly output
- Print-ready formatting
- Consistent cross-platform rendering

### Getting a DynamicDocs API Key
1. Sign up at [dynamicdocs.com](https://dynamicdocs.com/)
2. Get your API key from the dashboard
3. Add it to your `.env.local` file

### Alternative: Local LaTeX Installation
If you prefer to compile LaTeX locally:
1. Install a LaTeX distribution (TeX Live, MiKTeX, etc.)
2. Ensure `pdflatex` is available in your PATH
3. The application will fall back to local compilation if the API is unavailable

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── generate-pdf/  # PDF generation endpoint
│   │   └── generate-latex/ # LaTeX generation endpoint
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/            # React components
│   ├── ResumeForm.tsx     # Main form component
│   └── ResumePreview.tsx  # Preview modal
├── lib/                   # Utility libraries
│   ├── pdfGenerator.ts    # PDF generation service
│   ├── templateEngine.ts  # Template processing
│   └── utils.ts           # Helper functions
├── templates/             # LaTeX templates
│   └── resume.tex         # LaTeX resume template
└── types/                 # TypeScript types
    └── resume.ts          # Resume data interfaces
```

## Future Enhancements

- [ ] LinkedIn job scraping integration
- [ ] AI-powered resume tailoring for specific jobs
- [ ] Multiple LaTeX template styles
- [ ] Resume versioning and history
- [ ] ATS optimization features
- [ ] Multi-language support
- [ ] Resume analytics and insights

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you have any questions or need help, please:
1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue if your problem isn't already reported
3. Contact the maintainers

## Acknowledgments

- [DynamicDocs](https://dynamicdocs.com/) for LaTeX to PDF conversion API
- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for utility-first CSS
- [Lucide](https://lucide.dev/) for beautiful icons