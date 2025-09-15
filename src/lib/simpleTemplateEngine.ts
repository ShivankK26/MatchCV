import { ResumeData } from '@/types/resume'

export class SimpleTemplateEngine {
  static processTemplate(template: string, data: ResumeData): string {
    let result = template

    // Replace personal info
    result = this.replacePersonalInfo(result, data.personalInfo)
    
    // Replace education
    result = this.replaceEducation(result, data.education)
    
    // Replace work experience
    result = this.replaceWorkExperience(result, data.workExperience)
    
    // Replace projects
    result = this.replaceProjects(result, data.projects)
    
    // Replace skills
    result = this.replaceSkills(result, data.skills)
    
    // Replace certifications
    result = this.replaceCertifications(result, data.certifications)

    return result
  }

  private static escapeLatex(text: string): string {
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

    // Handle conditional blocks
    if (personalInfo.summary) {
      result = result.replace(/\{\{#if personalInfo\.summary\}\}([\s\S]*?)\{\{\/if\}\}/g, '$1')
    } else {
      result = result.replace(/\{\{#if personalInfo\.summary\}\}([\s\S]*?)\{\{\/if\}\}/g, '')
    }

    if (personalInfo.linkedin) {
      result = result.replace(/\{\{#if personalInfo\.linkedin\}\}([\s\S]*?)\{\{\/if\}\}/g, '$1')
    } else {
      result = result.replace(/\{\{#if personalInfo\.linkedin\}\}([\s\S]*?)\{\{\/if\}\}/g, '')
    }

    if (personalInfo.github) {
      result = result.replace(/\{\{#if personalInfo\.github\}\}([\s\S]*?)\{\{\/if\}\}/g, '$1')
    } else {
      result = result.replace(/\{\{#if personalInfo\.github\}\}([\s\S]*?)\{\{\/if\}\}/g, '')
    }

    if (personalInfo.website) {
      result = result.replace(/\{\{#if personalInfo\.website\}\}([\s\S]*?)\{\{\/if\}\}/g, '$1')
    } else {
      result = result.replace(/\{\{#if personalInfo\.website\}\}([\s\S]*?)\{\{\/if\}\}/g, '')
    }

    return result
  }

  private static replaceEducation(template: string, education: any[]): string {
    let result = template

    if (!education || education.length === 0) {
      result = result.replace(/\{\{#if education\}\}([\s\S]*?)\{\{\/if\}\}/g, '')
      return result
    }

    // Process education section
    const educationRegex = /\{\{#if education\}\}([\s\S]*?)\{\{\/if\}\}/g
    const match = result.match(educationRegex)
    
    if (match) {
      const educationTemplate = match[0]
        .replace(/\{\{#if education\}\}/, '')
        .replace(/\{\{\/if\}\}/, '')

      let educationLatex = ''
      education.forEach(edu => {
        let eduLatex = educationTemplate
          .replace(/\{\{\{institution\}\}\}/g, this.escapeLatex(edu.institution || ''))
          .replace(/\{\{\{startDate\}\}\}/g, this.escapeLatex(edu.startDate || ''))
          .replace(/\{\{\{endDate\}\}\}/g, this.escapeLatex(edu.endDate || ''))
          .replace(/\{\{\{degree\}\}\}/g, this.escapeLatex(edu.degree || ''))
          .replace(/\{\{\{field\}\}\}/g, this.escapeLatex(edu.field || ''))
          .replace(/\{\{\{location\}\}\}/g, this.escapeLatex(edu.location || ''))
          .replace(/\{\{\{gpa\}\}\}/g, this.escapeLatex(edu.gpa || ''))
          .replace(/\{\{#if current\}\}Present\{\{else\}\}\{\{\{endDate\}\}\}\{\{\/if\}\}/g, edu.current ? 'Present' : this.escapeLatex(edu.endDate || ''))

        // Handle GPA
        if (edu.gpa) {
          eduLatex = eduLatex.replace(/\{\{#if gpa\}\}([\s\S]*?)\{\{\/if\}\}/g, '$1')
        } else {
          eduLatex = eduLatex.replace(/\{\{#if gpa\}\}([\s\S]*?)\{\{\/if\}\}/g, '')
        }

        educationLatex += eduLatex
      })

      result = result.replace(educationRegex, educationLatex)
    }

    return result
  }

  private static replaceWorkExperience(template: string, workExperience: any[]): string {
    let result = template

    if (!workExperience || workExperience.length === 0) {
      result = result.replace(/\{\{#if workExperience\}\}([\s\S]*?)\{\{\/if\}\}/g, '')
      return result
    }

    // Process work experience section
    const workRegex = /\{\{#if workExperience\}\}([\s\S]*?)\{\{\/if\}\}/g
    const match = result.match(workRegex)
    
    if (match) {
      const workTemplate = match[0]
        .replace(/\{\{#if workExperience\}\}/, '')
        .replace(/\{\{\/if\}\}/, '')

      let workLatex = ''
      workExperience.forEach(work => {
        let workItemLatex = workTemplate
          .replace(/\{\{\{company\}\}\}/g, this.escapeLatex(work.company || ''))
          .replace(/\{\{\{position\}\}\}/g, this.escapeLatex(work.position || ''))
          .replace(/\{\{\{location\}\}\}/g, this.escapeLatex(work.location || ''))
          .replace(/\{\{\{startDate\}\}\}/g, this.escapeLatex(work.startDate || ''))
          .replace(/\{\{\{endDate\}\}\}/g, this.escapeLatex(work.endDate || ''))
          .replace(/\{\{\{description\}\}\}/g, this.escapeLatex(work.description || ''))
          .replace(/\{\{#if current\}\}Present\{\{else\}\}\{\{\{endDate\}\}\}\{\{\/if\}\}/g, work.current ? 'Present' : this.escapeLatex(work.endDate || ''))

        // Handle description
        if (work.description) {
          workItemLatex = workItemLatex.replace(/\{\{#if description\}\}([\s\S]*?)\{\{\/if\}\}/g, '$1')
        } else {
          workItemLatex = workItemLatex.replace(/\{\{#if description\}\}([\s\S]*?)\{\{\/if\}\}/g, '')
        }

        // Handle achievements
        if (work.achievements && work.achievements.length > 0) {
          const achievementsLatex = work.achievements
            .filter(achievement => achievement && achievement.trim())
            .map(achievement => `\\resumeItem{${this.escapeLatex(achievement)}}`)
            .join('\n        ')
          
          workItemLatex = workItemLatex.replace(/\{\{#each achievements\}\}([\s\S]*?)\{\{\/each\}\}/g, achievementsLatex)
        } else {
          workItemLatex = workItemLatex.replace(/\{\{#each achievements\}\}([\s\S]*?)\{\{\/each\}\}/g, '')
        }

        workLatex += workItemLatex
      })

      result = result.replace(workRegex, workLatex)
    }

    return result
  }

  private static replaceProjects(template: string, projects: any[]): string {
    let result = template

    if (!projects || projects.length === 0) {
      result = result.replace(/\{\{#if projects\}\}([\s\S]*?)\{\{\/if\}\}/g, '')
      return result
    }

    // Process projects section
    const projectsRegex = /\{\{#if projects\}\}([\s\S]*?)\{\{\/if\}\}/g
    const match = result.match(projectsRegex)
    
    if (match) {
      const projectsTemplate = match[0]
        .replace(/\{\{#if projects\}\}/, '')
        .replace(/\{\{\/if\}\}/, '')

      let projectsLatex = ''
      projects.forEach(project => {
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
          
          projectLatex = projectLatex.replace(/\{\{#each achievements\}\}([\s\S]*?)\{\{\/each\}\}/g, achievementsLatex)
        } else {
          projectLatex = projectLatex.replace(/\{\{#each achievements\}\}([\s\S]*?)\{\{\/each\}\}/g, '')
        }

        // Handle URL
        if (project.url) {
          projectLatex = projectLatex.replace(/\{\{#if url\}\}([\s\S]*?)\{\{\/if\}\}/g, '$1')
        } else {
          projectLatex = projectLatex.replace(/\{\{#if url\}\}([\s\S]*?)\{\{\/if\}\}/g, '')
        }

        // Handle GitHub URL
        if (project.githubUrl) {
          projectLatex = projectLatex.replace(/\{\{#if githubUrl\}\}([\s\S]*?)\{\{\/if\}\}/g, '$1')
        } else {
          projectLatex = projectLatex.replace(/\{\{#if githubUrl\}\}([\s\S]*?)\{\{\/if\}\}/g, '')
        }

        projectsLatex += projectLatex
      })

      result = result.replace(projectsRegex, projectsLatex)
    }

    return result
  }

  private static replaceSkills(template: string, skills: any[]): string {
    let result = template

    if (!skills || skills.length === 0) {
      result = result.replace(/\{\{#if skills\}\}([\s\S]*?)\{\{\/if\}\}/g, '')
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
    const skillsRegex = /\{\{#if skills\}\}([\s\S]*?)\{\{\/if\}\}/g
    const match = result.match(skillsRegex)
    
    if (match) {
      const skillsTemplate = match[0]
        .replace(/\{\{#if skills\}\}/, '')
        .replace(/\{\{\/if\}\}/, '')
        .replace(/\{\{#each skills\}\}([\s\S]*?)\{\{\/each\}\}/g, skillsString)

      result = result.replace(skillsRegex, skillsTemplate)
    }

    return result
  }

  private static replaceCertifications(template: string, certifications: any[]): string {
    let result = template

    if (!certifications || certifications.length === 0) {
      result = result.replace(/\{\{#if certifications\}\}([\s\S]*?)\{\{\/if\}\}/g, '')
      return result
    }

    // Process certifications section
    const certsRegex = /\{\{#if certifications\}\}([\s\S]*?)\{\{\/if\}\}/g
    const match = result.match(certsRegex)
    
    if (match) {
      const certsTemplate = match[0]
        .replace(/\{\{#if certifications\}\}/, '')
        .replace(/\{\{\/if\}\}/, '')

      let certsLatex = ''
      certifications.forEach(cert => {
        let certLatex = certsTemplate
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
          certLatex = certLatex.replace(/\{\{#if url\}\}([\s\S]*?)\{\{\/if\}\}/g, '$1')
        } else {
          certLatex = certLatex.replace(/\{\{#if url\}\}([\s\S]*?)\{\{\/if\}\}/g, '')
        }

        certsLatex += certLatex
      })

      result = result.replace(certsRegex, certsLatex)
    }

    return result
  }
}
