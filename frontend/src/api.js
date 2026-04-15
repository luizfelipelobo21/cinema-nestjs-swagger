const BASE_URL = window.location.port === '5173' ? 'http://localhost:3000' : '';

// ==================== FILMES ====================
export async function fetchFilmes() {
    try {
        const response = await fetch(`${BASE_URL}/filme`);
        if (!response.ok) throw new Error('Erro ao buscar filmes');
        return response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function criarFilme(dadosFilme) {
    const response = await fetch(`${BASE_URL}/filme`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosFilme)
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Erro ao criar filme');
    }
    return response.json();
}

export async function excluirFilme(id) {
    const response = await fetch(`${BASE_URL}/filme/${id}`, { method: 'DELETE' });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Erro ao excluir filme');
    }
    return response.json();
}

export async function editarFilme(id, dadosFilme) {
    const response = await fetch(`${BASE_URL}/filme/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosFilme)
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Erro ao editar filme');
    }
    return response.json();
}

// ==================== SALAS ====================
export async function fetchSalas() {
    try {
        const response = await fetch(`${BASE_URL}/sala`);
        if (!response.ok) throw new Error('Erro ao buscar salas');
        return response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function criarSala(dadosSala) {
    const response = await fetch(`${BASE_URL}/sala`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosSala)
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Erro ao criar sala');
    }
    return response.json();
}

export async function editarSala(id, dadosSala) {
    const response = await fetch(`${BASE_URL}/sala/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosSala)
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Erro ao editar sala');
    }
    return response.json();
}

export async function excluirSala(id) {
    const response = await fetch(`${BASE_URL}/sala/${id}`, { method: 'DELETE' });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Erro ao excluir sala');
    }
    return response.json();
}

// ==================== SESSÕES ====================
export async function fetchSessoes() {
    try {
        const response = await fetch(`${BASE_URL}/sessao`);
        if (!response.ok) throw new Error('Erro ao buscar sessões');
        return response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function criarSessao(dadosSessao) {
    const response = await fetch(`${BASE_URL}/sessao`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosSessao)
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Erro ao criar sessão');
    }
    return response.json();
}

export async function editarSessao(id, dadosSessao) {
    const response = await fetch(`${BASE_URL}/sessao/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosSessao)
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Erro ao editar sessão');
    }
    return response.json();
}

export async function excluirSessao(id) {
    const response = await fetch(`${BASE_URL}/sessao/${id}`, { method: 'DELETE' });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Erro ao excluir sessão');
    }
    return response.json();
}

// ==================== SNACKS ====================
export async function fetchSnacks() {
    try {
        const response = await fetch(`${BASE_URL}/snack`);
        if (!response.ok) throw new Error('Erro ao buscar snacks');
        return response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function criarSnack(dadosSnack) {
    const response = await fetch(`${BASE_URL}/snack`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosSnack)
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Erro ao criar snack');
    }
    return response.json();
}

export async function editarSnack(id, dadosSnack) {
    const response = await fetch(`${BASE_URL}/snack/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosSnack)
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Erro ao editar snack');
    }
    return response.json();
}

export async function excluirSnack(id) {
    const response = await fetch(`${BASE_URL}/snack/${id}`, { method: 'DELETE' });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Erro ao excluir snack');
    }
    return response.json();
}

// ==================== INGRESSOS ====================
export async function criarIngresso(dadosIngresso) {
    const response = await fetch(`${BASE_URL}/ingresso`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosIngresso)
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Erro ao criar ingresso');
    }
    return response.json();
}

// ==================== PEDIDOS ====================
export async function criarPedido(dadosPedido) {
    const response = await fetch(`${BASE_URL}/pedido`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosPedido)
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || 'Erro ao criar pedido');
    }
    return response.json();
}

