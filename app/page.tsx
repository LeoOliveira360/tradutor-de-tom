'use client'

import { useState } from 'react'

export default function Home() {
  const [draft, setDraft] = useState('')
  const [completion, setCompletion] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const tones = [
    {
      id: 'professional',
      label: 'Profissional',
      icon: '💼',
      description: 'Formal e corporativo',
      color: 'from-blue-500 to-indigo-600',
      hoverColor: 'hover:from-blue-600 hover:to-indigo-700'
    },
    {
      id: 'friendly',
      label: 'Amigável',
      icon: '🤝',
      description: 'Caloroso e acessível',
      color: 'from-green-500 to-emerald-600',
      hoverColor: 'hover:from-green-600 hover:to-emerald-700'
    },
    {
      id: 'urgent',
      label: 'Urgente',
      icon: '⚡',
      description: 'Direto e firme',
      color: 'from-red-500 to-pink-600',
      hoverColor: 'hover:from-red-600 hover:to-pink-700'
    },
    {
      id: 'persuasive',
      label: 'Persuasivo',
      icon: '🎯',
      description: 'Convincente e estratégico',
      color: 'from-purple-500 to-violet-600',
      hoverColor: 'hover:from-purple-600 hover:to-violet-700'
    }
  ]

  const handleRewrite = async (tone: string, description: string) => {
    if (!draft.trim()) {
      alert('Por favor, digite seu rascunho primeiro!')
      return
    }
    
    setIsLoading(true)
    setCompletion('')
    
    try {
      const response = await fetch('/api/rewrite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: draft,
          tone,
          description
        }),
      })
      
      if (!response.ok) {
        throw new Error('Erro na requisição')
      }
      
      const text = await response.text()
      setCompletion(text)
      
    } catch (error) {
      console.error('Erro:', error)
      alert('Erro ao reescrever o texto. Tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent animate-fade-in">
              ✨ O Tradutor de Tom
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              Transforme seus rascunhos em mensagens profissionais com o poder da Inteligência Artificial
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          
          {/* Input Section */}
          <div className="animate-slide-up">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
              <div className="bg-gradient-to-r from-slate-700 to-slate-800 px-6 py-4">
                <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                  <span>📝</span>
                  <span>Seu Rascunho</span>
                </h2>
                <p className="text-slate-300 text-sm mt-1">
                  Digite sua mensagem original
                </p>
              </div>
              <div className="p-6">
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Ex: Preciso do relatório até amanhã, não se atrase."
                  className="w-full h-64 sm:h-80 p-4 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none text-slate-800 placeholder-slate-400 text-base"
                />
                <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                  <span>💡</span>
                  <span>Dica: Seja direto e natural em seu rascunho</span>
                </div>
              </div>
            </div>

            {/* Tone Buttons */}
            <div className="mt-6 bg-white rounded-2xl shadow-xl border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <span>🎨</span>
                <span>Escolha o Tom</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tones.map((tone) => (
                  <button
                    key={tone.id}
                    onClick={() => handleRewrite(tone.id, tone.description)}
                    disabled={isLoading || !draft.trim()}
                    className={`group relative overflow-hidden bg-gradient-to-r ${tone.color} ${tone.hoverColor} text-white rounded-xl p-5 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-4xl group-hover:scale-110 transition-transform">
                        {tone.icon}
                      </span>
                      <span className="font-bold text-lg">{tone.label}</span>
                      <span className="text-xs opacity-90">{tone.description}</span>
                    </div>
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Output Section */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden sticky top-28">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
                <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                  <span>✨</span>
                  <span>Resultado IA</span>
                </h2>
                <p className="text-indigo-100 text-sm mt-1">
                  Sua mensagem reescrita
                </p>
              </div>
              <div className="p-6">
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center h-64 sm:h-80">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600"></div>
                    <p className="mt-4 text-slate-600 font-medium">Reescrevendo sua mensagem...</p>
                    <p className="text-sm text-slate-400 mt-2">A mágica da IA está acontecendo ✨</p>
                  </div>
                ) : completion ? (
                  <div className="space-y-4">
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border-2 border-indigo-100">
                      <p className="text-slate-800 leading-relaxed whitespace-pre-wrap text-base">
                        {completion}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(completion)
                        alert('Texto copiado!')
                      }}
                      className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
                    >
                      <span>📋</span>
                      <span>Copiar Texto</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-64 sm:h-80 text-slate-400">
                    <div className="text-6xl mb-4">🤖</div>
                    <p className="text-center font-medium text-slate-600">
                      Escolha um tom e veja a mágica acontecer
                    </p>
                    <p className="text-center text-sm mt-2 max-w-xs">
                      Sua mensagem reescrita aparecerá aqui
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-lg border border-slate-200">
            <span className="text-2xl">⚡</span>
            <span className="text-slate-700 font-medium">
              Powered by IA | Velocidade Instantânea
            </span>
          </div>
        </div>
      </div>
    </main>
  )
}