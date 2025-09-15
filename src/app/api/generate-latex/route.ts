import { NextRequest, NextResponse } from 'next/server'
import { DirectTemplateEngine } from '@/lib/directTemplateEngine'
import { ResumeData } from '@/types/resume'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { resumeData } = body

    if (!resumeData) {
      return NextResponse.json(
        { error: 'Resume data is required' },
        { status: 400 }
      )
    }

    // Generate LaTeX content directly from data (no template file needed)
    const latexContent = DirectTemplateEngine.processTemplate('', resumeData as ResumeData)

    return NextResponse.json({ 
      latexContent,
      filename: `${resumeData.personalInfo.firstName}_${resumeData.personalInfo.lastName}_Resume.tex`
    })
  } catch (error) {
    console.error('Error generating LaTeX:', error)
    return NextResponse.json(
      { error: 'Failed to generate LaTeX' },
      { status: 500 }
    )
  }
}

