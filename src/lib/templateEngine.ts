import { ResumeData } from '@/types/resume'

export class TemplateEngine {
  static processTemplate(template: string, data: ResumeData): string {
    let processedTemplate = template

    // Replace personal info
    processedTemplate = this.replacePersonalInfo(processedTemplate, data.personalInfo)

    // Replace work experience
    processedTemplate = this.replaceWorkExperience(processedTemplate, data.workExperience)

    // Replace education
    processedTemplate = this.replaceEducation(processedTemplate, data.education)

    // Replace skills
    processedTemplate = this.replaceSkills(processedTemplate, data.skills)

    // Replace projects
    processedTemplate = this.replaceProjects(processedTemplate, data.projects)

    // Replace certifications
    processedTemplate = this.replaceCertifications(processedTemplate, data.certifications)

    return processedTemplate
  }

  private static escapeLatex(text: string): string {
    if (!text) return ''
    
    // Escape LaTeX special characters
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

  private static replacePersonalInfo(template: string, personalInfo: any): string {
    let result = template

    // Replace simple fields
    result = result.replace(/\{\{personalInfo\.firstName\}\}/g, this.escapeLatex(personalInfo.firstName || ''))
    result = result.replace(/\{\{personalInfo\.lastName\}\}/g, this.escapeLatex(personalInfo.lastName || ''))
    result = result.replace(/\{\{personalInfo\.location\}\}/g, this.escapeLatex(personalInfo.location || ''))
    result = result.replace(/\{\{personalInfo\.phone\}\}/g, this.escapeLatex(personalInfo.phone || ''))
    result = result.replace(/\{\{personalInfo\.email\}\}/g, this.escapeLatex(personalInfo.email || ''))
    result = result.replace(/\{\{personalInfo\.linkedin\}\}/g, this.escapeLatex(personalInfo.linkedin || ''))
    result = result.replace(/\{\{personalInfo\.github\}\}/g, this.escapeLatex(personalInfo.github || ''))
    result = result.replace(/\{\{personalInfo\.website\}\}/g, this.escapeLatex(personalInfo.website || ''))
    result = result.replace(/\{\{personalInfo\.summary\}\}/g, this.escapeLatex(personalInfo.summary || ''))

    // Handle conditional blocks for personal info
    result = this.processConditionalBlocks(result, personalInfo)

    return result
  }

  private static replaceWorkExperience(template: string, workExperience: any[]): string {
    let result = template

    if (!workExperience || workExperience.length === 0) {
      // Remove the entire work experience section
      result = result.replace(/\{\{#if workExperience\}\}[\s\S]*?\{\{\/if\}\}/g, '')
      return result
    }

    // Process work experience section
    const workExperienceRegex = /\{\{#if workExperience\}\}([\s\S]*?)\{\{\/if\}\}/g
    const workExperienceMatch = result.match(workExperienceRegex)

    if (workExperienceMatch) {
      const workExperienceTemplate = workExperienceMatch[0]
        .replace(/\{\{#if workExperience\}\}/, '')
        .replace(/\{\{\/if\}\}/, '')

      let workExperienceLatex = ''
      workExperience.forEach((work, index) => {
        let workLatex = workExperienceTemplate
          .replace(/\{\{\{position\}\}\}/g, this.escapeLatex(work.position || ''))
          .replace(/\{\{\{company\}\}\}/g, this.escapeLatex(work.company || ''))
          .replace(/\{\{\{location\}\}\}/g, this.escapeLatex(work.location || ''))
          .replace(/\{\{\{startDate\}\}\}/g, this.escapeLatex(work.startDate || ''))
          .replace(/\{\{\{endDate\}\}\}/g, this.escapeLatex(work.endDate || ''))
          .replace(/\{\{#if current\}\}Present\{\{else\}\}\{\{\{endDate\}\}\}\{\{\/if\}\}/g, work.current ? 'Present' : this.escapeLatex(work.endDate || ''))

        // Handle description
        if (work.description) {
          workLatex = workLatex.replace(/\{\{#if description\}\}\s*\\resumeItem\{\{\{\{description\}\}\}\}\s*\{\{\/if\}\}/g, `\\resumeItem{${this.escapeLatex(work.description)}}`)
        } else {
          workLatex = workLatex.replace(/\{\{#if description\}\}\s*\\resumeItem\{\{\{\{description\}\}\}\}\s*\{\{\/if\}\}/g, '')
        }

        // Handle achievements
        if (work.achievements && work.achievements.length > 0) {
          const achievementsLatex = work.achievements
            .filter(achievement => achievement && achievement.trim())
            .map(achievement => `\\resumeItem{${this.escapeLatex(achievement)}}`)
            .join('\n        ')
          
          workLatex = workLatex.replace(/\{\{#each achievements\}\}[\s\S]*?\{\{\/each\}\}/g, achievementsLatex)
        } else {
          workLatex = workLatex.replace(/\{\{#each achievements\}\}[\s\S]*?\{\{\/each\}\}/g, '')
        }

        workExperienceLatex += workLatex
      })

      result = result.replace(workExperienceRegex, workExperienceLatex)
    }

    return result
  }

  private static replaceEducation(template: string, education: any[]): string {
    let result = template

    if (!education || education.length === 0) {
      // Remove the entire education section
      result = result.replace(/\{\{#if education\}\}[\s\S]*?\{\{\/if\}\}/g, '')
      return result
    }

    // Process education section
    const educationRegex = /\{\{#if education\}\}([\s\S]*?)\{\{\/if\}\}/g
    const educationMatch = result.match(educationRegex)

    if (educationMatch) {
      const educationTemplate = educationMatch[0]
        .replace(/\{\{#if education\}\}/, '')
        .replace(/\{\{\/if\}\}/, '')

      let educationLatex = ''
      education.forEach((edu, index) => {
        let eduLatex = educationTemplate
          .replace(/\{\{\{institution\}\}\}/g, this.escapeLatex(edu.institution || ''))
          .replace(/\{\{\{startDate\}\}\}/g, this.escapeLatex(edu.startDate || ''))
          .replace(/\{\{\{endDate\}\}\}/g, this.escapeLatex(edu.endDate || ''))
          .replace(/\{\{\{degree\}\}\}/g, this.escapeLatex(edu.degree || ''))
          .replace(/\{\{\{field\}\}\}/g, this.escapeLatex(edu.field || ''))
          .replace(/\{\{\{location\}\}\}/g, this.escapeLatex(edu.location || ''))
          .replace(/\{\{#if current\}\}Present\{\{else\}\}\{\{\{endDate\}\}\}\{\{\/if\}\}/g, edu.current ? 'Present' : this.escapeLatex(edu.endDate || ''))

        // Handle GPA
        if (edu.gpa) {
          eduLatex = eduLatex.replace(/\{\{#if gpa\}\}[\s\S]*?\{\{\/if\}\}/g, 
            `\\resumeItemListStart\n        \\resumeItem{GPA: ${this.escapeLatex(edu.gpa)}}\n      \\resumeItemListEnd`)
        } else {
          eduLatex = eduLatex.replace(/\{\{#if gpa\}\}[\s\S]*?\{\{\/if\}\}/g, '')
        }

        educationLatex += eduLatex
      })

      result = result.replace(educationRegex, educationLatex)
    }

    return result
  }

  private static replaceSkills(template: string, skills: any[]): string {
    let result = template

    if (!skills || skills.length === 0) {
      // Remove the entire skills section
      result = result.replace(/\{\{#if skills\}\}[\s\S]*?\{\{\/if\}\}/g, '')
      return result
    }

    // Group skills by category
    const skillsByCategory = skills.reduce((acc, skill) => {
      const category = skill.category || 'Other'
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push(skill.name)
      return acc
    }, {} as Record<string, string[]>)

    // Create skills string
    const skillsString = Object.entries(skillsByCategory)
      .map(([category, skillNames]) => `\\textbf{${this.escapeLatex(category)}}: ${skillNames.map(name => this.escapeLatex(name)).join(', ')}`)
      .join('\\\\\n        ')

    // Replace skills section
    const skillsRegex = /\{\{#if skills\}\}[\s\S]*?\{\{\/if\}\}/g
    const skillsMatch = result.match(skillsRegex)

    if (skillsMatch) {
      const skillsTemplate = skillsMatch[0]
        .replace(/\{\{#if skills\}\}/, '')
        .replace(/\{\{\/if\}\}/, '')
        .replace(/\{\{#each skills\}\}[\s\S]*?\{\{\/each\}\}/g, skillsString)

      result = result.replace(skillsRegex, skillsTemplate)
    }

    return result
  }

  private static replaceProjects(template: string, projects: any[]): string {
    let result = template

    if (!projects || projects.length === 0) {
      // Remove the entire projects section
      result = result.replace(/\{\{#if projects\}\}[\s\S]*?\{\{\/if\}\}/g, '')
      return result
    }

    // Process projects section
    const projectsRegex = /\{\{#if projects\}\}([\s\S]*?)\{\{\/if\}\}/g
    const projectsMatch = result.match(projectsRegex)

    if (projectsMatch) {
      const projectsTemplate = projectsMatch[0]
        .replace(/\{\{#if projects\}\}/, '')
        .replace(/\{\{\/if\}\}/, '')

      let projectsLatex = ''
      projects.forEach((project, index) => {
        let projectLatex = projectsTemplate
          .replace(/\{\{\{name\}\}\}/g, this.escapeLatex(project.name || ''))
          .replace(/\{\{\{startDate\}\}\}/g, this.escapeLatex(project.startDate || ''))
          .replace(/\{\{\{endDate\}\}\}/g, this.escapeLatex(project.endDate || ''))
          .replace(/\{\{\{description\}\}\}/g, this.escapeLatex(project.description || ''))
          .replace(/\{\{\{url\}\}\}/g, this.escapeLatex(project.url || ''))
          .replace(/\{\{\{githubUrl\}\}\}/g, this.escapeLatex(project.githubUrl || ''))
          .replace(/\{\{#if current\}\}Present\{\{else\}\}\{\{\{endDate\}\}\}\{\{\/if\}\}/g, project.current ? 'Present' : this.escapeLatex(project.endDate || ''))

        // Handle technologies
        if (project.technologies && project.technologies.length > 0) {
          const technologiesString = project.technologies.map(tech => this.escapeLatex(tech)).join(', ')
          projectLatex = projectLatex.replace(/\{\{\{#each technologies\}\}\}\{\{\{this\}\}\}\{\{\{#unless @last\}\}\}, \{\{\{\/unless\}\}\}\{\{\{\/each\}\}\}/g, technologiesString)
        } else {
          projectLatex = projectLatex.replace(/\{\{\{#each technologies\}\}\}\{\{\{this\}\}\}\{\{\{#unless @last\}\}\}, \{\{\{\/unless\}\}\}\{\{\{\/each\}\}\}/g, '')
        }

        // Handle achievements
        if (project.achievements && project.achievements.length > 0) {
          const achievementsLatex = project.achievements
            .filter(achievement => achievement && achievement.trim())
            .map(achievement => `\\resumeItem{${this.escapeLatex(achievement)}}`)
            .join('\n            ')
          
          projectLatex = projectLatex.replace(/\{\{#each achievements\}\}[\s\S]*?\{\{\/each\}\}/g, achievementsLatex)
        } else {
          projectLatex = projectLatex.replace(/\{\{#each achievements\}\}[\s\S]*?\{\{\/each\}\}/g, '')
        }

        // Handle URL
        if (project.url) {
          projectLatex = projectLatex.replace(/\{\{#if url\}\}[\s\S]*?\{\{\/if\}\}/g, 
            `\\resumeItem{Project URL: \\href{https://${this.escapeLatex(project.url)}}{\\underline{${this.escapeLatex(project.url)}}}}`)
        } else {
          projectLatex = projectLatex.replace(/\{\{#if url\}\}[\s\S]*?\{\{\/if\}\}/g, '')
        }

        // Handle GitHub URL
        if (project.githubUrl) {
          projectLatex = projectLatex.replace(/\{\{#if githubUrl\}\}[\s\S]*?\{\{\/if\}\}/g, 
            `\\resumeItem{GitHub: \\href{https://${this.escapeLatex(project.githubUrl)}}{\\underline{${this.escapeLatex(project.githubUrl)}}}}`)
        } else {
          projectLatex = projectLatex.replace(/\{\{#if githubUrl\}\}[\s\S]*?\{\{\/if\}\}/g, '')
        }

        projectsLatex += projectLatex
      })

      result = result.replace(projectsRegex, projectsLatex)
    }

    return result
  }

  private static replaceCertifications(template: string, certifications: any[]): string {
    let result = template

    if (!certifications || certifications.length === 0) {
      // Remove the entire certifications section
      result = result.replace(/\{\{#if certifications\}\}[\s\S]*?\{\{\/if\}\}/g, '')
      return result
    }

    // Process certifications section
    const certificationsRegex = /\{\{#if certifications\}\}([\s\S]*?)\{\{\/if\}\}/g
    const certificationsMatch = result.match(certificationsRegex)

    if (certificationsMatch) {
      const certificationsTemplate = certificationsMatch[0]
        .replace(/\{\{#if certifications\}\}/, '')
        .replace(/\{\{\/if\}\}/, '')

      let certificationsLatex = ''
      certifications.forEach((cert, index) => {
        let certLatex = certificationsTemplate
          .replace(/\{\{\{name\}\}\}/g, this.escapeLatex(cert.name || ''))
          .replace(/\{\{\{issueDate\}\}\}/g, this.escapeLatex(cert.issueDate || ''))
          .replace(/\{\{\{issuer\}\}\}/g, this.escapeLatex(cert.issuer || ''))
          .replace(/\{\{\{credentialId\}\}\}/g, this.escapeLatex(cert.credentialId || ''))
          .replace(/\{\{\{url\}\}\}/g, this.escapeLatex(cert.url || ''))

        // Handle credential ID
        if (cert.credentialId) {
          certLatex = certLatex.replace(/\{\{#if credentialId\}\} - ID: \{\{\{credentialId\}\}\}\{\{\/if\}\}/g, ` - ID: ${this.escapeLatex(cert.credentialId)}`)
        } else {
          certLatex = certLatex.replace(/\{\{#if credentialId\}\} - ID: \{\{\{credentialId\}\}\}\{\{\/if\}\}/g, '')
        }

        // Handle URL
        if (cert.url) {
          certLatex = certLatex.replace(/\{\{#if url\}\}[\s\S]*?\{\{\/if\}\}/g, 
            `\\resumeItemListStart\n        \\resumeItem{Credential URL: \\href{https://${this.escapeLatex(cert.url)}}{\\underline{${this.escapeLatex(cert.url)}}}}\n      \\resumeItemListEnd`)
        } else {
          certLatex = certLatex.replace(/\{\{#if url\}\}[\s\S]*?\{\{\/if\}\}/g, '')
        }

        certificationsLatex += certLatex
      })

      result = result.replace(certificationsRegex, certificationsLatex)
    }

    return result
  }

  private static processConditionalBlocks(template: string, data: any): string {
    let result = template

    // Handle simple conditional blocks like {{#if personalInfo.summary}}
    const conditionalRegex = /\{\{#if ([^}]+)\}\}([\s\S]*?)\{\{\/if\}\}/g
    let match

    while ((match = conditionalRegex.exec(result)) !== null) {
      const condition = match[1]
      const content = match[2]
      
      // Check if the condition is true
      const isTrue = this.evaluateCondition(condition, data)
      
      if (isTrue) {
        result = result.replace(match[0], content)
      } else {
        result = result.replace(match[0], '')
      }
    }

    return result
  }

  private static evaluateCondition(condition: string, data: any): boolean {
    // Handle nested property access like personalInfo.summary
    const parts = condition.split('.')
    let value = data
    
    for (const part of parts) {
      if (value && typeof value === 'object' && part in value) {
        value = value[part]
      } else {
        return false
      }
    }
    
    // Check if value is truthy
    return Boolean(value)
  }
}