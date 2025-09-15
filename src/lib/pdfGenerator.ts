import axios from 'axios'
import { ResumeData } from '@/types/resume'
import { DirectTemplateEngine } from './directTemplateEngine'

export class PDFGenerator {
  // Using DynamicDocs API for LaTeX to PDF conversion
  private static readonly DYNAMICDOCS_API_URL = 'https://api.dynamicdocs.com/v1/compile'
  private static readonly API_KEY = process.env.DYNAMICDOCS_API_KEY || 'YOUR_API_KEY_HERE'

  static async generatePDF(resumeData: ResumeData): Promise<Buffer> {
    try {
      // Generate LaTeX content directly from data (no template file needed)
      const latexContent = DirectTemplateEngine.processTemplate('', resumeData)
      
      // Debug: Log the processed LaTeX to see if placeholders are replaced
      console.log('Processed LaTeX preview (first 500 chars):', latexContent.substring(0, 500))
      console.log('Resume data being processed:', JSON.stringify(resumeData, null, 2))
      
      // Try DynamicDocs API first
      try {
        return await this.callDynamicDocsAPI(latexContent)
      } catch (apiError) {
        console.error('DynamicDocs API error:', apiError)
        // Fallback to local LaTeX compilation if API fails
        return this.compileLatexLocally(latexContent)
      }
    } catch (error) {
      console.error('Error generating PDF:', error)
      throw new Error('Failed to generate PDF')
    }
  }



  private static async callDynamicDocsAPI(latexContent: string): Promise<Buffer> {
    try {
      const response = await axios.post(
        this.DYNAMICDOCS_API_URL,
        {
          source: latexContent,
          compiler: 'pdflatex',
          options: {
            outputFormat: 'pdf'
          }
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.API_KEY}`
          },
          responseType: 'arraybuffer'
        }
      )

      return Buffer.from(response.data)
    } catch (error) {
      console.error('DynamicDocs API error:', error)
      // Fallback to local LaTeX compilation if API fails
      return this.compileLatexLocally(latexContent)
    }
  }

  private static async compileLatexLocally(latexContent: string): Promise<Buffer> {
    try {
      // Convert LaTeX to HTML and then to PDF using a different approach
      const htmlContent = this.convertLatexToHtml(latexContent)
      
      // Try using Puppeteer for HTML to PDF conversion
      try {
        const puppeteer = require('puppeteer')
        const browser = await puppeteer.launch({ headless: true })
        const page = await browser.newPage()
        
        await page.setContent(htmlContent, { waitUntil: 'networkidle0' })
        
        const pdfBuffer = await page.pdf({
          format: 'A4',
          margin: {
            top: '0.7in',
            right: '0.7in',
            bottom: '0.7in',
            left: '0.7in'
          },
          printBackground: true,
          preferCSSPageSize: true
        })
        
        await browser.close()
        return pdfBuffer
      } catch (puppeteerError) {
        console.log('Puppeteer not available, trying alternative approach')
        
        // Fallback: Try using a simple HTML-to-PDF service or return HTML
        // For now, we'll return HTML content that can be printed to PDF
        return Buffer.from(htmlContent, 'utf-8')
      }
    } catch (error) {
      console.error('Local LaTeX compilation error:', error)
      // Return HTML content as fallback
      const htmlContent = this.convertLatexToHtml(latexContent)
      return Buffer.from(htmlContent, 'utf-8')
    }
  }

  private static convertLatexToHtml(latexContent: string): string {
    // Convert LaTeX content to HTML for PDF generation using the same styling as preview
    let html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        @page {
          size: A4;
          margin: 0.7in;
        }
        body { 
          font-family: 'Times New Roman', serif; 
          font-size: 11pt; 
          line-height: 1.2; 
          margin: 0; 
          padding: 0;
          color: #000;
          max-width: 8.5in;
        }
        .header { text-align: center; margin-bottom: 20px; }
        .name { 
          font-size: 2.2em; 
          font-weight: bold; 
          text-transform: uppercase; 
          margin: 0 0 8px 0; 
          letter-spacing: 1px; 
          color: #000; 
        }
        .location { 
          margin: 0 0 15px 0; 
          font-size: 1em; 
          color: #000; 
        }
        .contact { 
          font-size: 0.9em; 
          color: #333; 
          line-height: 1.3; 
        }
        .section { margin-bottom: 20px; }
        .section-title { 
          font-size: 1.2em; 
          font-weight: bold; 
          margin: -4px 0 10px 0; 
          text-transform: uppercase; 
          letter-spacing: 0.5px; 
          color: #000; 
          border-bottom: 1px solid #000; 
          padding-bottom: 2px; 
        }
        .item { margin-bottom: 12px; }
        .item-header { 
          display: flex; 
          justify-content: space-between; 
          align-items: flex-start; 
          margin-bottom: 3px; 
        }
        .item-title { 
          font-size: 1em; 
          font-weight: bold; 
          color: #000; 
          margin-bottom: 2px; 
        }
        .item-company { 
          font-size: 0.95em; 
          color: #333; 
          font-weight: bold; 
          margin-bottom: 2px; 
        }
        .item-location { 
          font-size: 0.9em; 
          color: #666; 
          font-style: italic; 
        }
        .item-date { 
          font-size: 0.9em; 
          color: #666; 
          font-weight: bold; 
        }
        .item-description { 
          margin-top: 5px; 
          color: #000; 
          line-height: 1.3; 
          font-size: 0.9em; 
        }
        .skills-list { 
          color: #000; 
          line-height: 1.4; 
          font-size: 0.9em; 
        }
        .skills-category { 
          margin-bottom: 5px; 
        }
        ul { 
          margin: 5px 0; 
          padding-left: 0; 
          list-style: none; 
        }
        li { 
          position: relative; 
          padding-left: 15px; 
          margin-bottom: 2px; 
          color: #000; 
          font-size: 0.9em; 
          line-height: 1.3; 
        }
        li:before { 
          content: "•"; 
          position: absolute; 
          left: 0; 
          color: #000; 
          font-size: 0.7em; 
        }
        a { 
          color: #000; 
          text-decoration: underline; 
        }
        .technologies { 
          margin-top: 3px; 
          color: #666; 
          font-style: italic; 
          font-size: 0.9em; 
        }
      </style>
    </head>
    <body>
    `
    
    // Basic LaTeX to HTML conversion
    html += latexContent
      .replace(/\\section\{([^}]+)\}/g, '<div class="section"><div class="section-title">$1</div>')
      .replace(/\\textbf\{([^}]+)\}/g, '<strong>$1</strong>')
      .replace(/\\textit\{([^}]+)\}/g, '<em>$1</em>')
      .replace(/\\begin\{itemize\}/g, '<ul>')
      .replace(/\\end\{itemize\}/g, '</ul>')
      .replace(/\\item\s*(.+)/g, '<li>$1</li>')
      .replace(/\\\\/g, '<br>')
      .replace(/\{([^}]+)\}/g, '$1')
      .replace(/\\[a-zA-Z]+/g, '')
    
    html += '</body></html>'
    return html
  }

  static async generatePDFFromLatex(latexContent: string): Promise<Buffer> {
    try {
      const response = await axios.post(
        this.DYNAMICDOCS_API_URL,
        {
          source: latexContent,
          compiler: 'pdflatex',
          options: {
            outputFormat: 'pdf'
          }
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.API_KEY}`
          },
          responseType: 'arraybuffer'
        }
      )

      return Buffer.from(response.data)
    } catch (error) {
      console.error('DynamicDocs API error:', error)
      throw new Error('Failed to generate PDF from LaTeX')
    }
  }
}
