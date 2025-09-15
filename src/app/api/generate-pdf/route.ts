import { NextRequest, NextResponse } from 'next/server'
import { PDFGenerator } from '@/lib/pdfGenerator'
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

    // Generate PDF from LaTeX
    const pdfBuffer = await PDFGenerator.generatePDF(resumeData as ResumeData)

    // Check if it's HTML content (fallback) or actual PDF
    const bufferString = pdfBuffer.toString('utf8', 0, 100) // Check first 100 characters
    const isHtml = bufferString.includes('<!DOCTYPE html>') || bufferString.includes('<html>')
    
    if (isHtml) {
      // Return HTML content for download
      return new NextResponse(pdfBuffer, {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Disposition': `attachment; filename="${resumeData.personalInfo.firstName}_${resumeData.personalInfo.lastName}_Resume.html"`,
          'Content-Length': pdfBuffer.length.toString(),
        },
      })
    } else {
      // Return PDF content
      return new NextResponse(pdfBuffer, {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="${resumeData.personalInfo.firstName}_${resumeData.personalInfo.lastName}_Resume.pdf"`,
          'Content-Length': pdfBuffer.length.toString(),
        },
      })
    }
  } catch (error) {
    console.error('Error generating PDF:', error)
    return NextResponse.json(
      { error: 'Failed to generate PDF. Please check your DynamicDocs API key or LaTeX installation.' },
      { status: 500 }
    )
  }
}
