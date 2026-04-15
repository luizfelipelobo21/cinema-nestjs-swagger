import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './AdminPage.css'
import { 
  fetchFilmes, criarFilme, editarFilme, excluirFilme,
  fetchSalas, criarSala, editarSala, excluirSala,
  fetchSessoes, criarSessao, editarSessao, excluirSessao,
  fetchSnacks, criarSnack, editarSnack, excluirSnack
} from './api'

function AdminPage() {
  const [activeTab, setActiveTab] = useState('filmes')
  const [loading, setLoading] = useState(true)

  // Dados em tela
  const [filmes, setFilmes] = useState([])
  const [salas, setSalas] = useState([])
  const [sessoes, setSessoes] = useState([])
  const [snacks, setSnacks] = useState([])

  // Controle de Modais
  const [modalType, setModalType] = useState(null) // 'filme' | 'sala' | 'sessao' | 'snack' | null
  const [editingItemId, setEditingItemId] = useState(null) // ID of the item being edited
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const [formData, setFormData] = useState({})

  const loadData = async () => {
    setLoading(true)
    try {
      const [fData, saData, seData, snData] = await Promise.all([
        fetchFilmes(),
        fetchSalas(),
        fetchSessoes(),
        fetchSnacks()
      ])
      setFilmes(fData)
      setSalas(saData)
      setSessoes(seData)
      setSnacks(snData)
    } catch (e) {
      console.error("Erro ao carregar dados:", e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const openModal = (type, itemToEdit = null) => {
    setModalType(type)
    if (itemToEdit) {
      setEditingItemId(itemToEdit.id)
      let defaultData = { ...itemToEdit };
      if (type === 'sessao' && defaultData.dataHorario) {
         defaultData.dataHorario = new Date(defaultData.dataHorario).toISOString().slice(0, 16);
      }
      setFormData(defaultData)
    } else {
      setEditingItemId(null)
      setFormData({}) // Reset form
    }
  }

  const handleDelete = async (type, id, nome) => {
    if (!confirm(`Tem certeza que deseja excluir "${nome}"? Esta ação não pode ser desfeita.`)) return
    try {
      if (type === 'filme') await excluirFilme(id)
      else if (type === 'sala') await excluirSala(id)
      else if (type === 'sessao') await excluirSessao(id)
      else if (type === 'snack') await excluirSnack(id)
      await loadData()
    } catch (error) {
      alert(`Erro ao excluir: ${error.message}`)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      if (modalType === 'filme') {
        const payload = {
          titulo: formData.titulo,
          genero: formData.genero,
          duracao: Number(formData.duracao),
          classificacaoEtaria: Number(formData.classificacaoEtaria)
        }
        if (editingItemId) await editarFilme(editingItemId, payload)
        else await criarFilme(payload)
      } 
      else if (modalType === 'sala') {
        const payload = {
          numero: Number(formData.numero),
          capacidade: Number(formData.capacidade)
        }
        if (editingItemId) await editarSala(editingItemId, payload)
        else await criarSala(payload)
      }
      else if (modalType === 'sessao') {
        const payload = {
          filmeId: Number(formData.filmeId),
          salaId: Number(formData.salaId),
          dataHorario: new Date(formData.dataHorario).toISOString(),
          valorIngresso: Number(formData.valorIngresso)
        }
        if (editingItemId) await editarSessao(editingItemId, payload)
        else await criarSessao(payload)
      }
      else if (modalType === 'snack') {
        const payload = {
          nome: formData.nome,
          preco: Number(formData.preco)
        }
        if (editingItemId) await editarSnack(editingItemId, payload)
        else await criarSnack(payload)
      }
      
      setModalType(null)
      setEditingItemId(null)
      await loadData() // Refresh everything
    } catch (error) {
      alert(`Erro: ${error.message}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="app-container">
      <header className="header" style={{flexWrap: 'wrap', gap:'15px'}}>
        <div className="logo-container" style={{display:'flex', alignItems:'center', gap:'15px'}}>
          <h1>Cinema API</h1>
          <Link to="/" className="nav-button" style={{fontSize:'13px', padding:'6px 14px', textDecoration:'none'}}>🎬 Vitrine</Link>
        </div>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <button className="nav-button" style={activeTab === 'filmes' ? { borderColor: '#fff' } : {}} onClick={() => setActiveTab('filmes')}>Filmes</button>
          <button className="nav-button" style={activeTab === 'salas' ? { borderColor: '#fff' } : {}} onClick={() => setActiveTab('salas')}>Salas</button>
          <button className="nav-button" style={activeTab === 'sessoes' ? { borderColor: '#fff' } : {}} onClick={() => setActiveTab('sessoes')}>Sessões</button>
          <button className="nav-button" style={activeTab === 'snacks' ? { borderColor: '#fff' } : {}} onClick={() => setActiveTab('snacks')}>Snacks</button>
        </div>
      </header>

      <main className="main-content">
        <section className="hero-section" style={{ marginBottom: '40px' }}>
          <h2>Gestão do <span className="gradient-text">Cinema</span></h2>
          <p>Plataforma administrativa para gerenciar Filmes, Salas, Sessões e Bombonière.</p>
        </section>

        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div><p>Sincronizando Banco de Dados...</p>
          </div>
        ) : (
          <>
            {/* ====== ABA: FILMES ====== */}
            {activeTab === 'filmes' && (
              <>
                <div style={{display:'flex', justifyContent:'space-between', marginBottom:'30px'}}>
                  <h3 className="section-title" style={{margin:0, border:0}}>Filmes em Cartaz</h3>
                  <button className="nav-button" style={{background: 'var(--accent-color)'}} onClick={() => openModal('filme')}>+ Novo Filme</button>
                </div>
                <div className="movies-grid">
                  {filmes.length === 0 ? <p style={{ color: 'var(--text-alt)' }}>Nenhum filme cadastrado.</p> : (
                    filmes.map(filme => (
                      <div key={filme.id} className="glass-card">
                        <div className="movie-title" style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:'8px'}}>
                          <span>{filme.titulo}</span>
                          <div style={{display:'flex', gap:'6px', flexShrink:0}}>
                            <button className="btn-edit" onClick={() => openModal('filme', filme)}>⚙️</button>
                            <button className="btn-edit" style={{borderColor:'rgba(220,50,50,0.3)', color:'#ff6b6b'}} onClick={() => handleDelete('filme', filme.id, filme.titulo)}>🗑️</button>
                          </div>
                        </div>
                        <div className="card-content">
                          <div className="metadata">
                            <div className="metadata-item"><span className="metadata-label">Gênero</span><span className="metadata-val">{filme.genero}</span></div>
                            <div className="metadata-item"><span className="metadata-label">Duração</span><span className="metadata-val">{filme.duracao}m</span></div>
                            <div className="metadata-item"><span className="metadata-label">Faixa Etária</span><span className="metadata-val">{filme.classificacaoEtaria === 0 ? 'Livre' : `+${filme.classificacaoEtaria}`}</span></div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}

            {/* ====== ABA: SALAS ====== */}
            {activeTab === 'salas' && (
              <>
                <div style={{display:'flex', justifyContent:'space-between', marginBottom:'30px'}}>
                  <h3 className="section-title" style={{margin:0, border:0}}>Salas do Cinema</h3>
                  <button className="nav-button" style={{background: 'var(--accent-color)'}} onClick={() => openModal('sala')}>+ Nova Sala</button>
                </div>
                <div className="movies-grid">
                  {salas.length === 0 ? <p style={{ color: 'var(--text-alt)' }}>Nenhuma sala cadastrada.</p> : (
                    salas.map(sala => (
                      <div key={sala.id} className="glass-card">
                        <div className="movie-title" style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:'8px'}}>
                          <span>Sala {sala.numero}</span>
                          <div style={{display:'flex', gap:'6px', flexShrink:0}}>
                            <button className="btn-edit" onClick={() => openModal('sala', sala)}>⚙️</button>
                            <button className="btn-edit" style={{borderColor:'rgba(220,50,50,0.3)', color:'#ff6b6b'}} onClick={() => handleDelete('sala', sala.id, `Sala ${sala.numero}`)}>🗑️</button>
                          </div>
                        </div>
                        <div className="card-content">
                          <div className="metadata">
                            <div className="metadata-item"><span className="metadata-label">Capacidade Máxima</span><span className="metadata-val">{sala.capacidade} lugares</span></div>
                            <div className="metadata-item"><span className="metadata-label">Sessões Agendadas</span><span className="metadata-val">{sala.sessoes?.length || 0}</span></div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}

            {/* ====== ABA: SESSÕES ====== */}
            {activeTab === 'sessoes' && (
              <>
                <div style={{display:'flex', justifyContent:'space-between', marginBottom:'30px'}}>
                  <h3 className="section-title" style={{margin:0, border:0}}>Sessões Agendadas</h3>
                  <button className="nav-button" style={{background: 'var(--accent-color)'}} onClick={() => openModal('sessao')}>+ Agendar Sessão</button>
                </div>
                <div className="movies-grid">
                  {sessoes.length === 0 ? <p style={{ color: 'var(--text-alt)' }}>Nenhuma sessão cadastrada.</p> : (
                    sessoes.map(sessao => (
                      <div key={sessao.id} className="glass-card">
                        <div className="movie-title" style={{color: 'var(--accent-color-light)', display:'flex', justifyContent:'space-between', alignItems:'center', gap:'8px'}}>
                          <span>
                            {new Date(sessao.dataHorario).toLocaleDateString()} às {new Date(sessao.dataHorario).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </span>
                          <div style={{display:'flex', gap:'6px', flexShrink:0}}>
                            <button className="btn-edit" onClick={() => openModal('sessao', sessao)}>⚙️</button>
                            <button className="btn-edit" style={{borderColor:'rgba(220,50,50,0.3)', color:'#ff6b6b'}} onClick={() => handleDelete('sessao', sessao.id, `Sessão de ${sessao.filme?.titulo || sessao.filmeId}`)}>🗑️</button>
                          </div>
                        </div>
                        <div className="card-content">
                          <div className="metadata">
                            <div className="metadata-item"><span className="metadata-label">Filme</span><span className="metadata-val">{sessao.filme?.titulo || `Filme #${sessao.filmeId}`}</span></div>
                            <div className="metadata-item"><span className="metadata-label">Sala</span><span className="metadata-val">Sala {sessao.sala?.numero || sessao.salaId}</span></div>
                            <div className="metadata-item"><span className="metadata-label">Preço Ingresso</span><span className="metadata-val">R$ {sessao.valorIngresso?.toFixed(2)}</span></div>
                          </div>
                        </div>
                        <div className="card-actions">
                           <button className="card-action">Vender Ingressos</button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}

            {/* ====== ABA: SNACKS ====== */}
            {activeTab === 'snacks' && (
              <>
                 <div style={{display:'flex', justifyContent:'space-between', marginBottom:'30px'}}>
                  <h3 className="section-title" style={{margin:0, border:0}}>Bombonière</h3>
                  <button className="nav-button" style={{background: 'var(--accent-color)'}} onClick={() => openModal('snack')}>+ Adicionar Snack</button>
                </div>
                <div className="movies-grid">
                  {snacks.length === 0 ? <p style={{ color: 'var(--text-alt)' }}>Nenhum snack cadastrado no sistema.</p> : (
                    snacks.map(snack => (
                      <div key={snack.id} className="glass-card">
                        <div className="movie-title" style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:'8px'}}>
                          <span>{snack.nome}</span>
                          <div style={{display:'flex', gap:'6px', flexShrink:0}}>
                            <button className="btn-edit" onClick={() => openModal('snack', snack)}>⚙️</button>
                            <button className="btn-edit" style={{borderColor:'rgba(220,50,50,0.3)', color:'#ff6b6b'}} onClick={() => handleDelete('snack', snack.id, snack.nome)}>🗑️</button>
                          </div>
                        </div>
                        <div className="card-content">
                          <div className="metadata">
                            <div className="metadata-item"><span className="metadata-label">Preço Tabela</span><span className="metadata-val">R$ {snack.preco?.toFixed(2)}</span></div>
                          </div>
                        </div>
                        <div className="card-actions">
                           <button className="card-action">Registrar Venda Solo</button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </>
        )}
      </main>

      {/* Dynamic Modal Renderer */}
      {modalType && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>
                {modalType === 'filme' && (editingItemId ? 'Editar Filme' : 'Novo Filme')}
                {modalType === 'sala' && (editingItemId ? 'Editar Sala' : 'Nova Sala')}
                {modalType === 'sessao' && (editingItemId ? 'Remarcar Sessão' : 'Agendar Sessão')}
                {modalType === 'snack' && (editingItemId ? 'Editar Produto' : 'Cadastrar Snack')}
              </h3>
              <button type="button" className="close-button" onClick={() => { setModalType(null); setEditingItemId(null); }}>×</button>
            </div>
            
            <form onSubmit={handleSubmit}>
              
              {/* Campos Filme */}
              {modalType === 'filme' && (
                <>
                  <div className="form-group"><label>Título</label><input type="text" name="titulo" className="form-input" value={formData.titulo || ''} onChange={handleInputChange} required /></div>
                  <div className="form-group"><label>Gênero</label><input type="text" name="genero" className="form-input" placeholder="Ex: Terror, Ação" value={formData.genero || ''} onChange={handleInputChange} required /></div>
                  <div className="form-group"><label>Duração (min)</label><input type="number" name="duracao" className="form-input" min="1" value={formData.duracao || ''} onChange={handleInputChange} required /></div>
                  <div className="form-group">
                    <label>Faixa Etária (0 = Livre)</label>
                    <input type="number" name="classificacaoEtaria" className="form-input" min="0" value={formData.classificacaoEtaria || ''} onChange={handleInputChange} required />
                  </div>
                </>
              )}

              {/* Campos Sala */}
              {modalType === 'sala' && (
                <>
                  <div className="form-group"><label>Número da Sala</label><input type="number" name="numero" className="form-input" min="1" value={formData.numero || ''} onChange={handleInputChange} required /></div>
                  <div className="form-group"><label>Capacidade Total</label><input type="number" name="capacidade" className="form-input" min="1" value={formData.capacidade || ''} onChange={handleInputChange} required /></div>
                </>
              )}

              {/* Campos Sessão */}
              {modalType === 'sessao' && (
                <>
                  <div className="form-group">
                    <label>Filme Selecionado</label>
                    <select name="filmeId" className="form-input" value={formData.filmeId || ''} onChange={handleInputChange} required>
                      <option value="" disabled>Selecione um filme em cartaz</option>
                      {filmes.map(f => (<option key={f.id} value={f.id}>{f.titulo}</option>))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Sala de Exibição</label>
                    <select name="salaId" className="form-input" value={formData.salaId || ''} onChange={handleInputChange} required>
                      <option value="" disabled>Selecione uma sala apropriada</option>
                      {salas.map(s => (<option key={s.id} value={s.id}>Sala {s.numero} ({s.capacidade} lugares)</option>))}
                    </select>
                  </div>
                  <div className="form-group"><label>Data e Horário</label><input type="datetime-local" name="dataHorario" className="form-input" value={formData.dataHorario || ''} onChange={handleInputChange} required /></div>
                  <div className="form-group"><label>Valor Padrão do Ingresso (R$)</label><input type="number" step="0.01" name="valorIngresso" className="form-input" min="0" value={formData.valorIngresso || ''} onChange={handleInputChange} required /></div>
                </>
              )}

               {/* Campos Snack */}
               {modalType === 'snack' && (
                <>
                  <div className="form-group"><label>Nome do Produto</label><input type="text" name="nome" className="form-input" placeholder="Ex: Pipoca M" value={formData.nome || ''} onChange={handleInputChange} required /></div>
                  <div className="form-group"><label>Preço de Venda (R$)</label><input type="number" step="0.01" name="preco" className="form-input" min="0" value={formData.preco || ''} onChange={handleInputChange} required /></div>
                </>
              )}

              <button type="submit" className="btn-submit" disabled={isSubmitting}>
                {isSubmitting ? (editingItemId ? 'Atualizando...' : 'Salvando no Banco...') : (editingItemId ? 'Salvar Alterações' : 'Finalizar Cadastro')}
              </button>
            </form>
          </div>
        </div>
      )}

      <footer>
        <p>Projeto de Interface para a Cinema API Rest</p>
      </footer>
    </div>
  )
}

export default AdminPage
