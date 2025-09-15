import { ResumeData } from '@/types/resume'

export class DirectTemplateEngine {
  static processTemplate(template: string, data: ResumeData): string {
    const { personalInfo, workExperience, education, skills, projects, certifications } = data

    // Escape LaTeX special characters
    const escapeLatex = (text: string): string => {
      if (!text) return ''
      return text
        .replace(/\\/g, '\\textbackslash{}')
        .replace(/\{/g, '\\{')
        .replace(/\}/g, '\\}')
        .replace(/\$/g, '\\$')
        .replace(/&/g, '\\&')
        .replace(/%/g, '\\%')
        .replace(/#/g, '\\#')
        .replace(/\^/g, '\\textasciicircum{}')
        .replace(/_/g, '\\_')
        .replace(/~/g, '\\textasciitilde{}')
    }

    // Build the LaTeX content directly
    let latexContent = `%-------------------------
% Resume in Latex
% AI Resume Generator
% Based off of: https://github.com/sb2nov/resume
% License : MIT
%------------------------

\\documentclass[letterpaper,11pt]{article}

\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{marvosym}
\\usepackage[usenames,dvipsnames]{color}
\\usepackage{verbatim}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{fancyhdr}
\\usepackage[english]{babel}
\\usepackage{tabularx}
\\usepackage{fontawesome5}
\\usepackage{multicol}
\\setlength{\\multicolsep}{-3.0pt}
\\setlength{\\columnsep}{-1pt}
\\input{glyphtounicode}

\\pagestyle{fancy}
\\fancyhf{} % clear all header and footer fields
\\fancyfoot{}
\\renewcommand{\\headrulewidth}{0pt}
\\renewcommand{\\footrulewidth}{0pt}

% Adjust margins
\\addtolength{\\oddsidemargin}{-0.6in}
\\addtolength{\\evensidemargin}{-0.5in}
\\addtolength{\\textwidth}{1.19in}
\\addtolength{\\topmargin}{-.7in}
\\addtolength{\\textheight}{1.4in}

\\urlstyle{same}

\\raggedbottom
\\raggedright
\\setlength{\\tabcolsep}{0in}

% Sections formatting
\\titleformat{\\section}{
  \\vspace{-4pt}\\scshape\\raggedright\\large\\bfseries
}{}{0em}{}[\\color{black}\\titlerule \\vspace{-5pt}]

% Ensure that generate pdf is machine readable/ATS parsable
\\pdfgentounicode=1

%-------------------------
% Custom commands
\\newcommand{\\resumeItem}[1]{
  \\item\\small{
    {#1 \\vspace{-2pt}}
  }
}

\\newcommand{\\classesList}[4]{
  \\item\\small{
    {#1 #2 #3 #4 \\vspace{-2pt}}
  }
}

\\newcommand{\\resumeSubheading}[4]{
  \\vspace{-2pt}\\item
    \\begin{tabular*}{1.0\\textwidth}[t]{l@{\\extracolsep{\\fill}}r}
      \\textbf{#1} & \\textbf{\\small #2} \\\\
      \\textit{\\small#3} & \\textit{\\small #4} \\\\
    \\end{tabular*}\\vspace{-7pt}
}

\\newcommand{\\resumeSubSubheading}[2]{
    \\item
    \\begin{tabular*}{0.97\\textwidth}{l@{\\extracolsep{\\fill}}r}
      \\textit{\\small#1} & \\textit{\\small #2} \\\\
    \\end{tabular*}\\vspace{-7pt}
}

\\newcommand{\\resumeProjectHeading}[2]{
    \\item
    \\begin{tabular*}{1.001\\textwidth}{l@{\\extracolsep{\\fill}}r}
      \\small#1 & \\textbf{\\small #2}\\\\
    \\end{tabular*}\\vspace{-7pt}
}

\\newcommand{\\resumeSubItem}[1]{\\resumeItem{#1}\\vspace{-4pt}}

\\renewcommand\\labelitemi{$\\vcenter{\\hbox{\\tiny$\\bullet$}}$}
\\renewcommand\\labelitemii{$\\vcenter{\\hbox{\\tiny$\\bullet$}}$}

\\newcommand{\\resumeSubHeadingListStart}{\\begin{itemize}[leftmargin=0.0in, label={}]}
\\newcommand{\\resumeSubHeadingListEnd}{\\end{itemize}}
\\newcommand{\\resumeItemListStart}{\\begin{itemize}}
\\newcommand{\\resumeItemListEnd}{\\end{itemize}\\vspace{-5pt}}

%-------------------------------------------
%%%%%%  RESUME STARTS HERE  %%%%%%%%%%%%%%%%%%%%%%%%%%%%

\\begin{document}

%----------HEADING----------
\\begin{center}
    {\\Huge \\scshape ${escapeLatex(personalInfo.firstName || '')} ${escapeLatex(personalInfo.lastName || '')}} \\\\ \\vspace{1pt}
    ${escapeLatex(personalInfo.location || '')} \\\\ \\vspace{1pt}
    \\small \\raisebox{-0.1\\height}\\faPhone\\ ${escapeLatex(personalInfo.phone || '')} ~ \\href{mailto:${escapeLatex(personalInfo.email || '')}}{\\raisebox{-0.2\\height}\\faEnvelope\\ \\underline{${escapeLatex(personalInfo.email || '')}}}} ~ 
    ${personalInfo.linkedin ? `\\href{https://${escapeLatex(personalInfo.linkedin)}}{\\raisebox{-0.2\\height}\\faLinkedin\\ \\underline{${escapeLatex(personalInfo.linkedin)}}}} ~` : ''}
    ${personalInfo.github ? `\\href{https://${escapeLatex(personalInfo.github)}}{\\raisebox{-0.2\\height}\\faGithub\\ \\underline{${escapeLatex(personalInfo.github)}}}` : ''}
    ${personalInfo.website ? ` ~ \\href{https://${escapeLatex(personalInfo.website)}}{\\raisebox{-0.2\\height}\\faGlobe\\ \\underline{${escapeLatex(personalInfo.website)}}}` : ''}
    \\vspace{-8pt}
\\end{center}`

    // Professional Summary
    if (personalInfo.summary) {
      latexContent += `
%-----------PROFESSIONAL SUMMARY-----------
\\section{Professional Summary}
\\begin{itemize}[leftmargin=0.15in, label={}]
    \\small{\\item{
        ${escapeLatex(personalInfo.summary)}
    }}
\\end{itemize}
\\vspace{-16pt}`
    }

    // Education
    if (education && education.length > 0) {
      latexContent += `
%-----------EDUCATION-----------
\\section{Education}
  \\resumeSubHeadingListStart`
      
      education.forEach(edu => {
        const endDate = edu.current ? 'Present' : (edu.endDate || '')
        latexContent += `
    \\resumeSubheading
      {${escapeLatex(edu.institution || '')}}{${escapeLatex(edu.startDate || '')} -- ${endDate}}
      {${escapeLatex(edu.degree || '')} in ${escapeLatex(edu.field || '')}}{${escapeLatex(edu.location || '')}}`
        
        if (edu.gpa) {
          latexContent += `
      \\resumeItemListStart
        \\resumeItem{GPA: ${escapeLatex(edu.gpa)}}
      \\resumeItemListEnd`
        }
      })
      
      latexContent += `
  \\resumeSubHeadingListEnd
\\vspace{-16pt}`
    }

    // Work Experience
    if (workExperience && workExperience.length > 0) {
      latexContent += `
%-----------EXPERIENCE-----------
\\section{Experience}
  \\resumeSubHeadingListStart`
      
      workExperience.forEach(work => {
        const endDate = work.current ? 'Present' : (work.endDate || '')
        latexContent += `
    \\resumeSubheading
      {${escapeLatex(work.company || '')}}{${escapeLatex(work.startDate || '')} -- ${endDate}}
      {${escapeLatex(work.position || '')}}{${escapeLatex(work.location || '')}}
      \\resumeItemListStart`
        
        if (work.description) {
          latexContent += `
        \\resumeItem{${escapeLatex(work.description)}}`
        }
        
        if (work.achievements && work.achievements.length > 0) {
          work.achievements.forEach(achievement => {
            if (achievement && achievement.trim()) {
              latexContent += `
        \\resumeItem{${escapeLatex(achievement)}}`
            }
          })
        }
        
        latexContent += `
      \\resumeItemListEnd`
      })
      
      latexContent += `
  \\resumeSubHeadingListEnd
\\vspace{-16pt}`
    }

    // Projects
    if (projects && projects.length > 0) {
      latexContent += `
%-----------PROJECTS-----------
\\section{Projects}
    \\vspace{-5pt}
    \\resumeSubHeadingListStart`
      
      projects.forEach(project => {
        const endDate = project.current ? 'Present' : (project.endDate || '')
        const technologies = project.technologies ? project.technologies.join(', ') : ''
        
        latexContent += `
      \\resumeProjectHeading
          {\\textbf{${escapeLatex(project.name || '')}} $|$ \\emph{${escapeLatex(technologies)}}}{${escapeLatex(project.startDate || '')} -- ${endDate}}
          \\resumeItemListStart
            \\resumeItem{${escapeLatex(project.description || '')}}`
        
        if (project.achievements && project.achievements.length > 0) {
          project.achievements.forEach(achievement => {
            if (achievement && achievement.trim()) {
              latexContent += `
            \\resumeItem{${escapeLatex(achievement)}}`
            }
          })
        }
        
        if (project.url) {
          latexContent += `
            \\resumeItem{Project URL: \\href{https://${escapeLatex(project.url)}}{\\underline{${escapeLatex(project.url)}}}}`
        }
        
        if (project.githubUrl) {
          latexContent += `
            \\resumeItem{GitHub: \\href{https://${escapeLatex(project.githubUrl)}}{\\underline{${escapeLatex(project.githubUrl)}}}}`
        }
        
        latexContent += `
          \\resumeItemListEnd
          \\vspace{-13pt}`
      })
      
      latexContent += `
    \\resumeSubHeadingListEnd
\\vspace{-15pt}`
    }

    // Technical Skills
    if (skills && skills.length > 0) {
      // Group skills by category
      const skillsByCategory = skills.reduce((acc, skill) => {
        const category = skill.category || 'Other'
        if (!acc[category]) {
          acc[category] = []
        }
        acc[category].push(skill.name)
        return acc
      }, {} as Record<string, string[]>)

      const skillsString = Object.entries(skillsByCategory)
        .map(([category, skillNames]) => `\\textbf{${escapeLatex(category)}}: ${skillNames.map(name => escapeLatex(name)).join(', ')}`)
        .join('\\\\\n        ')

      latexContent += `
%-----------TECHNICAL SKILLS-----------
\\section{Technical Skills}
\\begin{itemize}[leftmargin=0.15in, label={}]
    \\small{\\item{
        ${skillsString}
    }}
\\end{itemize}
\\vspace{-16pt}`
    }

    // Certifications
    if (certifications && certifications.length > 0) {
      latexContent += `
%-----------CERTIFICATIONS-----------
\\section{Certifications}
  \\resumeSubHeadingListStart`
      
      certifications.forEach(cert => {
        latexContent += `
    \\resumeSubheading
      {${escapeLatex(cert.name || '')}}{${escapeLatex(cert.issueDate || '')}}
      {${escapeLatex(cert.issuer || '')}${cert.credentialId ? ` - ID: ${escapeLatex(cert.credentialId)}` : ''}}`
        
        if (cert.url) {
          latexContent += `
      \\resumeItemListStart
        \\resumeItem{Credential URL: \\href{https://${escapeLatex(cert.url)}}{\\underline{${escapeLatex(cert.url)}}}}
      \\resumeItemListEnd`
        }
      })
      
      latexContent += `
  \\resumeSubHeadingListEnd
\\vspace{-16pt}`
    }

    latexContent += `
\\end{document}`

    return latexContent
  }
}
