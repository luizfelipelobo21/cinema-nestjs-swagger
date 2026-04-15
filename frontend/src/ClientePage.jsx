import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './ClientePage.css'
import { fetchFilmes, fetchSessoes, fetchSnacks, criarIngresso, criarPedido } from './api'

const GENERO_EMOJIS = {
  'ação': '💥', 'terror': '👻', 'comédia': '😂', 'drama': '🎭',
  'romance': '💕', 'ficção': '🚀', 'animação': '🎨', 'aventura': '⚔️',
  'suspense': '🔍', 'fantasia': '🧙', 'documentário': '📽️',
}

function getFilmeEmoji(genero) {
  if (!genero) return '🎬'
  const lower = genero.toLowerCase()
  for (const [key, emoji] of Object.entries(GENERO_EMOJIS)) {
    if (lower.includes(key)) return emoji
  }
  return '🎬'
}

function ClientePage() {
  const [filmes, setFilmes] = useState([])
  const [sessoes, setSessoes] = useState([])
  const [snacks, setSnacks] = useState([])
  const [loading, setLoading] = useState(true)

  // Flow state
  const [selectedFilmeId, setSelectedFilmeId] = useState(null)
  const [selectedSessao, setSelectedSessao] = useState(null)

  // Cart
  const [qtyInteira, setQtyInteira] = useState(0)
  const [qtyMeia, setQtyMeia] = useState(0)
  const [cartSnacks, setCartSnacks] = useState({}) // { snackId: qty }

  // Submission
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [confirmationData, setConfirmationData] = useState(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const [f, se, sn] = await Promise.all([fetchFilmes(), fetchSessoes(), fetchSnacks()])
        setFilmes(f)
        setSessoes(se)
        setSnacks(sn)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const selectedFilme = filmes.find(f => f.id === selectedFilmeId)
  const filteredSessoes = sessoes.filter(s => s.filmeId === selectedFilmeId)

  const handleSelectFilme = (filme) => {
    setSelectedFilmeId(filme.id === selectedFilmeId ? null : filme.id)
    setSelectedSessao(null)
    setQtyInteira(0)
    setQtyMeia(0)
    setCartSnacks({})
  }

  const handleSelectSessao = (sessao) => {
    setSelectedSessao(sessao.id === selectedSessao?.id ? null : sessao)
    setQtyInteira(0)
    setQtyMeia(0)
    setCartSnacks({})
  }

  const toggleSnack = (snackId) => {
    setCartSnacks(prev => {
      const copy = { ...prev }
      if (copy[snackId]) {
        delete copy[snackId]
      } else {
        copy[snackId] = 1
      }
      return copy
    })
  }

  const addSnackQty = (snackId, delta) => {
    setCartSnacks(prev => {
      const copy = { ...prev }
      const newQty = (copy[snackId] || 0) + delta
      if (newQty <= 0) {
        delete copy[snackId]
      } else {
        copy[snackId] = newQty
      }
      return copy
    })
  }

  // Price calculations
  const precoInteira = selectedSessao?.valorIngresso || 0
  const precoMeia = precoInteira * 0.5 // 50% off
  const totalIngressos = (qtyInteira * precoInteira) + (qtyMeia * precoMeia)

  const totalSnacks = Object.entries(cartSnacks).reduce((sum, [id, qty]) => {
    const snack = snacks.find(s => s.id === Number(id))
    return sum + (snack ? snack.preco * qty : 0)
  }, 0)

  const totalGeral = totalIngressos + totalSnacks
  const totalTickets = qtyInteira + qtyMeia

  const handleFinalizar = async () => {
    if (totalTickets === 0) {
      alert('Selecione ao menos 1 ingresso.')
      return
    }
    setIsSubmitting(true)

    try {
      // 1. Create ingresso records
      const ingressosCriados = []

      for (let i = 0; i < qtyInteira; i++) {
        const ing = await criarIngresso({
          sessaoId: selectedSessao.id,
          tipo: 'Inteira',
          valorPago: precoInteira
        })
        ingressosCriados.push(ing)
      }

      for (let i = 0; i < qtyMeia; i++) {
        const ing = await criarIngresso({
          sessaoId: selectedSessao.id,
          tipo: 'Meia',
          valorPago: precoMeia
        })
        ingressosCriados.push(ing)
      }

      // 2. Create pedido
      const snackIds = []
      for (const [id, qty] of Object.entries(cartSnacks)) {
        for (let i = 0; i < qty; i++) {
          snackIds.push(Number(id))
        }
      }

      const pedido = await criarPedido({
        ingressosIds: ingressosCriados.map(i => i.id),
        snacksIds: snackIds
      })

      // 3. Show confirmation
      setConfirmationData({
        pedido,
        filme: selectedFilme,
        sessao: selectedSessao,
        qtyInteira,
        qtyMeia,
        snacksComprados: Object.entries(cartSnacks).map(([id, qty]) => ({
          ...snacks.find(s => s.id === Number(id)),
          qty
        })),
        totalGeral
      })

      // Reset cart
      setSelectedFilmeId(null)
      setSelectedSessao(null)
      setQtyInteira(0)
      setQtyMeia(0)
      setCartSnacks({})

    } catch (error) {
      alert(`Erro no pedido: ${error.message}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="cliente-container">
      <header className="cliente-header">
        <div className="logo">🎬 CineMax</div>
        <nav>
          <Link to="/admin" className="header-link">⚙️ Gestão</Link>
        </nav>
      </header>

      <section className="cliente-hero">
        <h1>Escolha seu <span className="highlight">Filme</span></h1>
        <p>Selecione um filme em cartaz, escolha o horário e garanta seus ingressos e snacks favoritos!</p>
      </section>

      <main className="cliente-main">
        {loading ? (
          <div className="empty-state">
            <span className="icon">⏳</span>
            <p>Carregando programação...</p>
          </div>
        ) : filmes.length === 0 ? (
          <div className="empty-state">
            <span className="icon">🎞️</span>
            <p>Nenhum filme em cartaz no momento. Volte em breve!</p>
          </div>
        ) : (
          <>
            {/* === STEP 1: Filmes === */}
            <h2 className="section-heading">🍿 Em Cartaz</h2>
            <div className="films-showcase">
              {filmes.map(filme => (
                <div
                  key={filme.id}
                  className={`film-card ${selectedFilmeId === filme.id ? 'selected' : ''}`}
                  onClick={() => handleSelectFilme(filme)}
                >
                  <div className="film-poster">{getFilmeEmoji(filme.genero)}</div>
                  <div className="film-info">
                    <h3>{filme.titulo}</h3>
                    <div className="film-tags">
                      <span className="film-tag">{filme.genero}</span>
                      <span className="film-tag">{filme.duracao}min</span>
                      <span className="film-tag age">{filme.classificacaoEtaria === 0 ? 'Livre' : `+${filme.classificacaoEtaria}`}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* === STEP 2: Sessões do filme selecionado === */}
            {selectedFilmeId && (
              <div className="sessions-panel">
                <h3>Sessões de <span>{selectedFilme?.titulo}</span></h3>
                {filteredSessoes.length === 0 ? (
                  <div className="empty-state">
                    <span className="icon">📅</span>
                    <p>Nenhuma sessão agendada para este filme.</p>
                  </div>
                ) : (
                  <div className="sessions-grid">
                    {filteredSessoes.map(sessao => (
                      <div
                        key={sessao.id}
                        className={`session-card ${selectedSessao?.id === sessao.id ? 'selected' : ''}`}
                        onClick={() => handleSelectSessao(sessao)}
                      >
                        <div className="session-date">
                          {new Date(sessao.dataHorario).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' })}
                          {' · '}
                          {new Date(sessao.dataHorario).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                        <div className="session-meta">
                          <span>Sala <strong>{sessao.sala?.numero || sessao.salaId}</strong></span>
                          <span>Ingresso <strong>R$ {sessao.valorIngresso?.toFixed(2)}</strong></span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* === STEP 3: Carrinho (Ingressos + Snacks) === */}
            {selectedSessao && (
              <div className="checkout-panel">
                <h3>🎟️ Monte seu Pedido</h3>

                {/* Ingressos */}
                <div className="checkout-section">
                  <h4>Ingressos</h4>
                  <div className="ticket-row">
                    <span className="ticket-type-label">Inteira</span>
                    <span className="ticket-price">R$ {precoInteira.toFixed(2)}</span>
                    <div className="qty-control">
                      <button className="qty-btn" onClick={() => setQtyInteira(Math.max(0, qtyInteira - 1))}>−</button>
                      <span className="qty-value">{qtyInteira}</span>
                      <button className="qty-btn" onClick={() => setQtyInteira(qtyInteira + 1)}>+</button>
                    </div>
                  </div>
                  <div className="ticket-row">
                    <span className="ticket-type-label">Meia-entrada <span style={{fontSize:'12px', color: 'var(--text-alt)'}}>(-50%)</span></span>
                    <span className="ticket-price">R$ {precoMeia.toFixed(2)}</span>
                    <div className="qty-control">
                      <button className="qty-btn" onClick={() => setQtyMeia(Math.max(0, qtyMeia - 1))}>−</button>
                      <span className="qty-value">{qtyMeia}</span>
                      <button className="qty-btn" onClick={() => setQtyMeia(qtyMeia + 1)}>+</button>
                    </div>
                  </div>
                </div>

                {/* Snacks */}
                {snacks.length > 0 && (
                  <div className="checkout-section">
                    <h4>🍿 Bombonière (opcional)</h4>
                    <div className="snacks-list">
                      {snacks.map(snack => {
                        const inCart = cartSnacks[snack.id]
                        return (
                          <div key={snack.id} className={`snack-item ${inCart ? 'in-cart' : ''}`}>
                            <span className="snack-emoji">🍿</span>
                            <div className="snack-details" onClick={() => { if (!inCart) toggleSnack(snack.id) }}>
                              <div className="snack-name">{snack.nome}</div>
                              <div className="snack-price">R$ {snack.preco?.toFixed(2)}</div>
                            </div>
                            {inCart ? (
                              <div className="qty-control">
                                <button className="qty-btn" onClick={() => addSnackQty(snack.id, -1)}>−</button>
                                <span className="qty-value">{cartSnacks[snack.id]}</span>
                                <button className="qty-btn" onClick={() => addSnackQty(snack.id, 1)}>+</button>
                              </div>
                            ) : (
                              <span className="snack-badge" onClick={() => toggleSnack(snack.id)}>ADD</span>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* Total */}
                <div className="total-bar">
                  <span className="total-label">Total</span>
                  <span className="total-value">R$ {totalGeral.toFixed(2)}</span>
                </div>

                <button
                  className="btn-finalizar"
                  onClick={handleFinalizar}
                  disabled={totalTickets === 0 || isSubmitting}
                >
                  {isSubmitting ? 'Processando Pedido...' : `Finalizar Pedido (${totalTickets} ingresso${totalTickets !== 1 ? 's' : ''})`}
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* === CONFIRMATION OVERLAY === */}
      {confirmationData && (
        <div className="confirmation-overlay">
          <div className="confirmation-card">
            <span className="check-icon">✅</span>
            <h2>Pedido Confirmado!</h2>
            <p className="subtitle">Seu pedido #{confirmationData.pedido.id} foi registrado com sucesso.</p>

            <div className="receipt">
              <div className="receipt-row">
                <span>Filme</span>
                <span className="val">{confirmationData.filme?.titulo}</span>
              </div>
              <div className="receipt-row">
                <span>Sessão</span>
                <span className="val">
                  {new Date(confirmationData.sessao.dataHorario).toLocaleDateString('pt-BR')}
                  {' · '}
                  {new Date(confirmationData.sessao.dataHorario).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div className="receipt-row">
                <span>Sala</span>
                <span className="val">{confirmationData.sessao.sala?.numero || confirmationData.sessao.salaId}</span>
              </div>
              {confirmationData.qtyInteira > 0 && (
                <div className="receipt-row">
                  <span>{confirmationData.qtyInteira}x Inteira</span>
                  <span className="val">R$ {(confirmationData.qtyInteira * confirmationData.sessao.valorIngresso).toFixed(2)}</span>
                </div>
              )}
              {confirmationData.qtyMeia > 0 && (
                <div className="receipt-row">
                  <span>{confirmationData.qtyMeia}x Meia</span>
                  <span className="val">R$ {(confirmationData.qtyMeia * confirmationData.sessao.valorIngresso * 0.5).toFixed(2)}</span>
                </div>
              )}
              {confirmationData.snacksComprados.map((s, i) => (
                <div key={i} className="receipt-row">
                  <span>{s.qty}x {s.nome}</span>
                  <span className="val">R$ {(s.preco * s.qty).toFixed(2)}</span>
                </div>
              ))}
              <div className="receipt-row total">
                <span>Total Pago</span>
                <span className="val">R$ {confirmationData.totalGeral.toFixed(2)}</span>
              </div>
            </div>

            <button className="btn-close-confirm" onClick={() => setConfirmationData(null)}>
              Voltar à Programação
            </button>
          </div>
        </div>
      )}

      <footer className="cliente-footer">
        <p>CineMax &copy; 2026 · <Link to="/admin">Painel Administrativo</Link></p>
      </footer>
    </div>
  )
}

export default ClientePage
