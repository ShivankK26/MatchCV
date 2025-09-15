'use client'

import React, { useState } from 'react'
import { FileText, Download, Eye } from 'lucide-react'
import ResumeForm from '@/components/ResumeForm'
import ResumePreview from '@/components/ResumePreview'
import { ResumeData } from '@/types/resume'

export default function Home() {
  const [resumeData, setResumeData] = useState<ResumeData | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSaveResume = (data: ResumeData) => {
    setResumeData(data)
    // In a real application, you would save this to a database
    console.log('Resume saved:', data)
  }

  const handlePreviewResume = (data: ResumeData) => {
    setResumeData(data)
    setShowPreview(true)
  }

  const handleDownloadPDF = async () => {
    if (!resumeData) return

    try {
      setLoading(true)
      const response = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeData
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate PDF')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${resumeData.personalInfo.firstName}_${resumeData.personalInfo.lastName}_Resume.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Error downloading PDF:', error)
      alert('Failed to download PDF. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleClosePreview = () => {
    setShowPreview(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <FileText className="w-8 h-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">AI Resume Generator</h1>
            </div>
            <div className="flex items-center space-x-4">
              {resumeData && (
                <>
                  <button
                    onClick={() => setShowPreview(true)}
                    className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </button>
                  <button
                    onClick={handleDownloadPDF}
                    disabled={loading}
                    className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 disabled:opacity-50"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    {loading ? 'Generating...' : 'Download PDF'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Create Your Professional Resume
            </h2>
            <p className="text-lg text-gray-600">
              Fill out the form below to generate a professional resume. You can preview it before downloading as a PDF.
            </p>
          </div>

          <ResumeForm
            onSave={handleSaveResume}
            onPreview={handlePreviewResume}
            initialData={resumeData || undefined}
          />
        </div>
      </main>

      {/* Preview Modal */}
      {showPreview && resumeData && (
        <ResumePreview
          resumeData={resumeData}
          onDownloadPDF={handleDownloadPDF}
          onClose={handleClosePreview}
        />
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-500">
              Built with Next.js, TypeScript, and DocRaptor for professional PDF generation.
            </p>
            <div className="mt-4 flex justify-center space-x-6">
              <a
                href="https://docraptor.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-500"
              >
                DocRaptor API
              </a>
              <a
                href="https://nextjs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-500"
              >
                Next.js
              </a>
              <a
                href="https://tailwindcss.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-500"
              >
                Tailwind CSS
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
