'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'

export default function LoginForm() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const formData = new FormData(e.currentTarget)

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.get('email'),
          password: formData.get('password'),
        }),
      })

      if (res.ok) {
        router.push('/admin/projects')
        router.refresh()
      } else {
        const data = await res.json()
        setError(data.error || 'Falha no login')
      }
    } catch {
      setError('Erro de rede. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100dvh-4rem)] flex items-center justify-center page-shell py-16">
      <div
        className="w-full max-w-sm border hairline rounded-md p-6 sm:p-8"
        style={{ background: 'color-mix(in srgb, var(--glass-bg) 90%, transparent)' }}
      >
        <p className="section-label mb-3">Admin</p>
        <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-theme-primary mb-2">
          Entrar
        </h1>
        <p className="text-sm text-theme-muted mb-6 leading-relaxed">
          Painel de projetos e aparência.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-sm text-theme-secondary">
              Email
            </label>
            <Input id="email" name="email" type="email" autoComplete="username" placeholder="Email" required />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="password" className="text-sm text-theme-secondary">
              Senha
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Senha"
              required
            />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <Button type="submit" className="w-full min-h-11" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>
        </form>
      </div>
    </div>
  )
}
