import { ResumeData } from '@/types/resume'

export class LaTeXToHtmlPreview {
  static generatePreview(resumeData: ResumeData): string {
    const { personalInfo, workExperience, education, skills, projects, certifications } = resumeData

    return `
      <div style="font-family: 'Times New Roman', serif; max-width: 8.5in; margin: 0 auto; padding: 0.7in; background: white; color: #000; line-height: 1.2; font-size: 11pt; min-height: 120vh;">
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 20px;">
          <h1 style="font-size: 2.2em; font-weight: bold; margin: 0 0 8px 0; text-transform: uppercase; letter-spacing: 1px; color: #000;">
            ${this.escapeHtml(personalInfo.firstName)} ${this.escapeHtml(personalInfo.lastName)}
          </h1>
          <div style="margin: 0 0 15px 0; font-size: 1em; color: #000;">
            ${this.escapeHtml(personalInfo.location)}
          </div>
          <div style="font-size: 0.9em; color: #333; line-height: 1.3;">
            ${this.escapeHtml(personalInfo.phone)} ~ 
            <a href="mailto:${personalInfo.email}" style="color: #000; text-decoration: underline;">${this.escapeHtml(personalInfo.email)}</a> ~
            ${personalInfo.linkedin ? `<a href="https://${personalInfo.linkedin}" style="color: #000; text-decoration: underline;">${this.escapeHtml(personalInfo.linkedin)}</a> ~` : ''}
            ${personalInfo.github ? `<a href="https://${personalInfo.github}" style="color: #000; text-decoration: underline;">${this.escapeHtml(personalInfo.github)}</a>` : ''}
            ${personalInfo.website ? ` ~ <a href="https://${personalInfo.website}" style="color: #000; text-decoration: underline;">${this.escapeHtml(personalInfo.website)}</a>` : ''}
          </div>
        </div>

        <!-- Professional Summary -->
        ${personalInfo.summary ? `
        <div style="margin-bottom: 20px;">
          <h2 style="font-size: 1.2em; font-weight: bold; margin: -4px 0 10px 0; text-transform: uppercase; letter-spacing: 0.5px; color: #000; border-bottom: 1px solid #000; padding-bottom: 2px;">
            Professional Summary
          </h2>
          <div style="margin: 0; line-height: 1.4; color: #000; font-size: 0.95em;">
            ${this.escapeHtml(personalInfo.summary)}
          </div>
        </div>
        ` : ''}

        <!-- Education -->
        ${education && education.length > 0 ? `
        <div style="margin-bottom: 20px;">
          <h2 style="font-size: 1.2em; font-weight: bold; margin: -4px 0 10px 0; text-transform: uppercase; letter-spacing: 0.5px; color: #000; border-bottom: 1px solid #000; padding-bottom: 2px;">
            Education
          </h2>
          ${education.map(edu => `
            <div style="margin-bottom: 12px;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 3px;">
                <div>
                  <div style="font-size: 1em; font-weight: bold; color: #000; margin-bottom: 2px;">${this.escapeHtml(edu.degree)} in ${this.escapeHtml(edu.field)}</div>
                  <div style="font-size: 0.95em; color: #333; font-weight: bold; margin-bottom: 2px;">${this.escapeHtml(edu.institution)}</div>
                  <div style="font-size: 0.9em; color: #666; font-style: italic;">${this.escapeHtml(edu.location)}</div>
                </div>
                <div style="font-size: 0.9em; color: #666; font-weight: bold;">
                  ${this.escapeHtml(edu.startDate)} -- ${edu.current ? 'Present' : this.escapeHtml(edu.endDate || '')}
                </div>
              </div>
              ${edu.gpa ? `
                <div style="margin-top: 5px; color: #000; line-height: 1.3;">
                  <ul style="list-style: none; padding-left: 0; margin: 0;">
                    <li style="position: relative; padding-left: 15px; margin-bottom: 2px; color: #000; font-size: 0.9em;">
                      <span style="position: absolute; left: 0; color: #000; font-size: 0.7em;">•</span>
                      GPA: ${this.escapeHtml(edu.gpa)}
                    </li>
                  </ul>
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
        ` : ''}

        <!-- Experience -->
        ${workExperience && workExperience.length > 0 ? `
        <div style="margin-bottom: 20px;">
          <h2 style="font-size: 1.2em; font-weight: bold; margin: -4px 0 10px 0; text-transform: uppercase; letter-spacing: 0.5px; color: #000; border-bottom: 1px solid #000; padding-bottom: 2px;">
            Experience
          </h2>
          ${workExperience.map(work => `
            <div style="margin-bottom: 12px;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 3px;">
                <div>
                  <div style="font-size: 1em; font-weight: bold; color: #000; margin-bottom: 2px;">${this.escapeHtml(work.position)}</div>
                  <div style="font-size: 0.95em; color: #333; font-weight: bold; margin-bottom: 2px;">${this.escapeHtml(work.company)}</div>
                  <div style="font-size: 0.9em; color: #666; font-style: italic;">${this.escapeHtml(work.location)}</div>
                </div>
                <div style="font-size: 0.9em; color: #666; font-weight: bold;">
                  ${this.escapeHtml(work.startDate)} -- ${work.current ? 'Present' : this.escapeHtml(work.endDate || '')}
                </div>
              </div>
              ${work.description ? `<div style="margin-top: 5px; color: #000; line-height: 1.3; font-size: 0.9em;">${this.escapeHtml(work.description)}</div>` : ''}
              ${work.achievements && work.achievements.length > 0 ? `
                <div style="margin-top: 5px;">
                  <ul style="list-style: none; padding-left: 0; margin: 0;">
                    ${work.achievements.filter(achievement => achievement && achievement.trim()).map(achievement => `
                      <li style="position: relative; padding-left: 15px; margin-bottom: 2px; color: #000; font-size: 0.9em; line-height: 1.3;">
                        <span style="position: absolute; left: 0; color: #000; font-size: 0.7em;">•</span>
                        ${this.escapeHtml(achievement)}
                      </li>
                    `).join('')}
                  </ul>
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
        ` : ''}

        <!-- Projects -->
        ${projects && projects.length > 0 ? `
        <div style="margin-bottom: 20px;">
          <h2 style="font-size: 1.2em; font-weight: bold; margin: -4px 0 10px 0; text-transform: uppercase; letter-spacing: 0.5px; color: #000; border-bottom: 1px solid #000; padding-bottom: 2px;">
            Projects
          </h2>
          ${projects.map(project => `
            <div style="margin-bottom: 12px;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 3px;">
                <div>
                  <div style="font-size: 1em; font-weight: bold; color: #000; margin-bottom: 2px;">${this.escapeHtml(project.name)}</div>
                  ${project.technologies && project.technologies.length > 0 ? `
                    <div style="margin-top: 3px; color: #666; font-style: italic; font-size: 0.9em;">
                      ${project.technologies.filter(tech => tech && tech.trim()).map(tech => this.escapeHtml(tech)).join(', ')}
                    </div>
                  ` : ''}
                </div>
                <div style="font-size: 0.9em; color: #666; font-weight: bold;">
                  ${this.escapeHtml(project.startDate)} -- ${project.current ? 'Present' : this.escapeHtml(project.endDate || '')}
                </div>
              </div>
              <div style="margin-top: 5px; color: #000; line-height: 1.3; font-size: 0.9em;">${this.escapeHtml(project.description)}</div>
              ${project.achievements && project.achievements.length > 0 ? `
                <div style="margin-top: 5px;">
                  <ul style="list-style: none; padding-left: 0; margin: 0;">
                    ${project.achievements.filter(achievement => achievement && achievement.trim()).map(achievement => `
                      <li style="position: relative; padding-left: 15px; margin-bottom: 2px; color: #000; font-size: 0.9em; line-height: 1.3;">
                        <span style="position: absolute; left: 0; color: #000; font-size: 0.7em;">•</span>
                        ${this.escapeHtml(achievement)}
                      </li>
                    `).join('')}
                  </ul>
                </div>
              ` : ''}
              ${project.url ? `<div style="margin-top: 5px; color: #000;">Project URL: <a href="https://${project.url}" style="color: #000; text-decoration: underline;">${this.escapeHtml(project.url)}</a></div>` : ''}
              ${project.githubUrl ? `<div style="margin-top: 5px; color: #000;">GitHub: <a href="https://${project.githubUrl}" style="color: #000; text-decoration: underline;">${this.escapeHtml(project.githubUrl)}</a></div>` : ''}
            </div>
          `).join('')}
        </div>
        ` : ''}

        <!-- Skills -->
        ${skills && skills.length > 0 ? `
        <div style="margin-bottom: 20px;">
          <h2 style="font-size: 1.2em; font-weight: bold; margin: -4px 0 10px 0; text-transform: uppercase; letter-spacing: 0.5px; color: #000; border-bottom: 1px solid #000; padding-bottom: 2px;">
            Technical Skills
          </h2>
          <div style="color: #000; line-height: 1.4; font-size: 0.9em;">
            ${this.groupSkillsByCategory(skills).map(([category, categorySkills]) => `
              <div style="margin-bottom: 5px;">
                <strong>${this.escapeHtml(category)}</strong>: ${categorySkills.map(skill => this.escapeHtml(skill.name)).join(', ')}
              </div>
            `).join('')}
          </div>
        </div>
        ` : ''}

        <!-- Certifications -->
        ${certifications && certifications.length > 0 ? `
        <div style="margin-bottom: 20px;">
          <h2 style="font-size: 1.2em; font-weight: bold; margin: -4px 0 10px 0; text-transform: uppercase; letter-spacing: 0.5px; color: #000; border-bottom: 1px solid #000; padding-bottom: 2px;">
            Certifications
          </h2>
          ${certifications.map(cert => `
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
              <div>
                <div style="font-size: 1em; font-weight: bold; color: #000; margin-bottom: 2px;">${this.escapeHtml(cert.name)}</div>
                <div style="font-size: 0.95em; color: #333; font-weight: bold;">${this.escapeHtml(cert.issuer)}${cert.credentialId ? ` - ID: ${this.escapeHtml(cert.credentialId)}` : ''}</div>
                ${cert.url ? `<div style="margin-top: 3px; color: #000;">Credential URL: <a href="https://${cert.url}" style="color: #000; text-decoration: underline;">${this.escapeHtml(cert.url)}</a></div>` : ''}
              </div>
              <div style="font-size: 0.9em; color: #666; font-weight: bold;">
                ${this.escapeHtml(cert.issueDate)}
              </div>
            </div>
          `).join('')}
        </div>
        ` : ''}

        <!-- Extra spacing to ensure scrollable content -->
        <div style="height: 200px; margin-top: 40px;">
          <div style="text-align: center; color: #999; font-size: 0.8em; padding: 20px;">
            End of Resume
          </div>
        </div>

      </div>
    `
  }

  private static escapeHtml(text: string): string {
    if (!text) return ''
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
  }

  private static groupSkillsByCategory(skills: any[]): [string, any[]][] {
    const grouped = skills.reduce((acc, skill) => {
      const category = skill.category || 'Other'
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push(skill)
      return acc
    }, {} as Record<string, any[]>)

    return Object.entries(grouped)
  }
}
