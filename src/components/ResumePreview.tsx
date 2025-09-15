'use client'

import React, { useState, useEffect } from 'react'
import { Download, Eye, EyeOff, FileText, Code } from 'lucide-react'
import { ResumeData } from '@/types/resume'
import { LaTeXToHtmlPreview } from '@/lib/latexToHtmlPreview'

interface ResumePreviewProps {
  resumeData: ResumeData
  onDownloadPDF: () => void
  onClose: () => void
}

export default function ResumePreview({ resumeData, onDownloadPDF, onClose }: ResumePreviewProps) {
  const [htmlContent, setHtmlContent] = useState<string>('')
  const [latexContent, setLatexContent] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [showPreview, setShowPreview] = useState(true)
  const [viewMode, setViewMode] = useState<'preview' | 'latex'>('preview')

  useEffect(() => {
    generatePreview()
  }, [resumeData])

  const generatePreview = async () => {
    try {
      setLoading(true)
      
      // Generate HTML preview
      const htmlPreview = LaTeXToHtmlPreview.generatePreview(resumeData)
      setHtmlContent(htmlPreview)
      
      // Generate LaTeX content for source view
      const response = await fetch('/api/generate-latex', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ resumeData }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate LaTeX')
      }

      const { latexContent } = await response.json()
      setLatexContent(latexContent)
    } catch (error) {
      console.error('Error generating preview:', error)
    } finally {
      setLoading(false)
    }
  }

  const escapeHtml = (text: string) => {
    const div = document.createElement('div')
    div.textContent = text
    return div.innerHTML
  }


  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Generating preview...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200 flex-shrink-0">
          <h2 className="text-xl font-semibold text-gray-900">Resume Preview</h2>
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-gray-300 rounded-md">
              <button
                onClick={() => setViewMode('preview')}
                className={`flex items-center px-3 py-2 text-sm ${
                  viewMode === 'preview' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <Eye className="w-4 h-4 mr-1" />
                Preview
              </button>
              <button
                onClick={() => setViewMode('latex')}
                className={`flex items-center px-3 py-2 text-sm ${
                  viewMode === 'latex' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <Code className="w-4 h-4 mr-1" />
                LaTeX
              </button>
            </div>
            <button
              onClick={onDownloadPDF}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              Close
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          {viewMode === 'preview' ? (
            <div className="h-full overflow-y-scroll p-4">
              <div 
                className="max-w-4xl mx-auto bg-white shadow-lg"
                dangerouslySetInnerHTML={{ __html: htmlContent }}
              />
            </div>
          ) : (
            <div className="h-full overflow-y-scroll p-4">
              <pre 
                className="max-w-4xl mx-auto bg-gray-50 p-4 rounded-lg border"
                style={{
                  whiteSpace: 'pre-wrap',
                  fontFamily: "'Courier New', monospace",
                  fontSize: '12px',
                  lineHeight: '1.4',
                  color: '#000000'
                }}
              >
                {latexContent}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
