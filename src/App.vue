<template>
  <div>
    <!-- CABEÇALHO -->
    <header class="top-bar">
      <div class="header-content">
        <div class="title-banner"><h1>🩸 Vampiro: A Máscara (5ª Edição) — Guia Completo &amp; Ficha Interativa</h1></div>
        <p class="subtitle">
          Os 13 Clãs + Caitiff &amp; Sangue-Fraco • As 12 Disciplinas • Tipos de Predador • Ficha Automática V5
        </p>

        <div class="header-controls">
          <div class="search-box">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Buscar clã, disciplina, ritual, alquimia, predador, loresheet ou termo..."
            />
            <button v-if="searchQuery" type="button" class="clear-btn" @click="searchQuery = ''">✕</button>
          </div>
        </div>
      </div>

      <nav class="tabs">
        <button type="button" class="tab-btn" :class="{ active: activeTab === 'regras' }" @click="selectTab('regras')">
          1. Meu Turno &amp; Regras
        </button>
        <button type="button" class="tab-btn" :class="{ active: activeTab === 'clas' }" @click="selectTab('clas')">
          2. Clãs (13 + Párias)
        </button>
        <button type="button" class="tab-btn" :class="{ active: activeTab === 'predadores' }" @click="selectTab('predadores')">
          3. Predadores &amp; Criação
        </button>
        <button type="button" class="tab-btn" :class="{ active: activeTab === 'disciplinas' }" @click="selectTab('disciplinas')">
          4. As 12 Disciplinas &amp; Rituais
        </button>
        <button type="button" class="tab-btn" :class="{ active: activeTab === 'vantagens' }" @click="selectTab('vantagens')">
          5. Vantagens &amp; Loresheets
        </button>
        <button type="button" class="tab-btn" :class="{ active: activeTab === 'glossario' }" @click="selectTab('glossario')">
          6. Glossário &amp; Siglas
        </button>
        <button type="button" class="tab-btn" :class="{ active: activeTab === 'ficha' }" @click="selectTab('ficha')">
          📜 Minha Ficha V5
        </button>
      </nav>
    </header>

    <main class="container">
      <!-- ===================================================================
           ABA 0: FICHA DE PERSONAGEM INTERATIVA V5
           =================================================================== -->
      <section v-if="activeTab === 'ficha' && !searchQuery">
        <div class="sheet-toolbar">
          <h2>📜 Ficha de Personagem — Vampiro: A Máscara 5ª Edição</h2>
          <div class="sheet-actions">
            <button type="button" class="action-btn save" @click="saveCharacter(true)">💾 Salvar Ficha</button>
            <button type="button" class="action-btn" @click="exportJson">⬇️ Exportar JSON</button>
            <button type="button" class="action-btn" @click="triggerImport">⬆️ Importar JSON</button>
            <input ref="fileInput" type="file" accept=".json" style="display: none" @change="importJson" />
            <button type="button" class="action-btn" @click="printSheet">🖨️ Imprimir / PDF</button>
            <button type="button" class="action-btn danger" @click="resetCharacter">🗑️ Limpar</button>
          </div>
        </div>
        <p class="section-note">{{ saveStatus }}</p>

        <!-- ROLADOR INTEGRADO NA FICHA -->
        <div class="roller-bar">
          <div class="roller-controls">
            <div class="field-group" style="min-width: 150px">
              <label>Atributo</label>
              <select v-model="selectedAttrKey">
                <option value="">-- Nenhum (0) --</option>
                <option v-for="a in flatAttributes" :key="a.key" :value="a.key">
                  {{ a.label }} ({{ char.attributes[a.key] }})
                </option>
              </select>
            </div>

            <div class="field-group" style="min-width: 170px">
              <label>Habilidade / Disciplina</label>
              <select v-model="selectedSkillKey">
                <option value="">-- Nenhuma (0) --</option>
                <option v-for="s in flatSkills" :key="s.key" :value="s.key">
                  {{ s.label }} ({{ char.skills[s.key] }})
                </option>
              </select>
            </div>

            <div class="field-group" style="width: 100px">
              <label>Bônus / Pen.</label>
              <input v-model.number="rollMod" type="number" min="-10" max="15" />
            </div>

            <button type="button" class="action-btn blood" @click="rollFromSheet">
              🎲 Rolar Parada ({{ computedPool }} dados / {{ char.hunger }} Fome)
            </button>

            <button
              type="button"
              class="action-btn"
              :disabled="!sheetRoll || rerollableIndices.length === 0"
              @click="rerollSheetWillpower"
            >
              🔥 Gastar FdV (Rerrolar até 3)
            </button>

            <button type="button" class="action-btn" @click="rouseCheckSheet">
              🩸 Checagem de Sangue (1d10)
            </button>
          </div>

          <div v-if="sheetRoll" style="margin-top: 0.7rem; display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem">
            <strong class="text-gold">{{ sheetRoll.successes }} Sucesso(s)</strong>
            <div style="display: flex; gap: 4px; flex-wrap: wrap">
              <span
                v-for="(d, idx) in sheetRoll.dice"
                :key="idx"
                class="die-chip"
                :class="{ hunger: d.isHunger, success: d.val >= 6 && d.val < 10, crit: d.val === 10 }"
              >
                {{ d.val }}
              </span>
            </div>
            <span v-if="sheetRoll.status === 'messy'" class="text-blood" style="font-weight: 700">
              ⚠️ CRÍTICO BAGUNÇADO (10 na Fome)!
            </span>
            <span v-else-if="sheetRoll.status === 'bestial'" class="text-blood" style="font-weight: 700">
              ☠️ RISCO DE FALHA BESTIAL (1 na Fome)!
            </span>
          </div>
        </div>

        <!-- CABEÇALHO DO PERSONAGEM -->
        <div class="sheet-grid-header">
          <div class="field-group">
            <label>Nome do Personagem</label>
            <input v-model="char.name" type="text" placeholder="Ex: Helena Valmont" />
          </div>
          <div class="field-group">
            <label>Conceito</label>
            <input v-model="char.concept" type="text" placeholder="Ex: Detetive Noir Desiludida" />
          </div>
          <div class="field-group">
            <label>Crônica</label>
            <input v-model="char.chronicle" type="text" placeholder="Ex: Noites de São Paulo" />
          </div>
          <div class="field-group">
            <label>Clã</label>
            <select v-model="char.clan">
              <option v-for="c in CLANS" :key="c.name" :value="c.name">{{ c.name }}</option>
            </select>
          </div>
          <div class="field-group">
            <label>Tipo de Predador</label>
            <select v-model="char.predator">
              <option v-for="p in PREDATOR_TYPES" :key="p.name" :value="p.name">{{ p.name }}</option>
            </select>
          </div>
          <div class="field-group">
            <label>Geração &amp; Senhor</label>
            <input v-model="char.generationSire" type="text" placeholder="Ex: 12ª Geração • Senhor: Marcus" />
          </div>
          <div class="field-group">
            <label>Ambição (Longo Prazo)</label>
            <input v-model="char.ambition" type="text" placeholder="Ex: Tornar-se Primogênita" />
          </div>
          <div class="field-group">
            <label>Desejo (Imediato)</label>
            <input v-model="char.desire" type="text" placeholder="Ex: Descobrir quem vazou o refúgio" />
          </div>
        </div>

        <!-- ATRIBUTOS (BOLINHAS 1-5) -->
        <div class="sheet-box">
          <h3>Atributos (Clique nas bolinhas para ajustar de 1 a 5)</h3>
          <div class="dots-grid-3">
            <div v-for="grp in ATTRIBUTE_GROUPS" :key="grp.group">
              <div class="dot-col-title">{{ grp.group }}</div>
              <div v-for="attr in grp.items" :key="attr.key" class="dot-row">
                <span>{{ attr.label }}</span>
                <div class="dots-control">
                  <span
                    v-for="n in 5"
                    :key="n"
                    class="dot"
                    :class="{ filled: n <= char.attributes[attr.key] }"
                    @click="setDot(char.attributes, attr.key, n)"
                  ></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- HABILIDADES (BOLINHAS 0-5) -->
        <div class="sheet-box">
          <h3>Habilidades (Clique nas bolinhas para ajustar de 0 a 5)</h3>
          <div class="dots-grid-3">
            <div v-for="grp in SKILL_GROUPS" :key="grp.group">
              <div class="dot-col-title">{{ grp.group }}</div>
              <div v-for="sk in grp.items" :key="sk.key" class="dot-row">
                <span>{{ sk.label }}</span>
                <div class="dots-control">
                  <span
                    v-for="n in 5"
                    :key="n"
                    class="dot"
                    :class="{ filled: n <= char.skills[sk.key] }"
                    @click="setDot(char.skills, sk.key, n)"
                  ></span>
                </div>
              </div>
            </div>
          </div>
          <div class="field-group" style="margin-top: 0.8rem">
            <label>Especializações de Habilidades</label>
            <input
              v-model="char.specialties"
              type="text"
              placeholder="Ex: Armas de Fogo (Pistolas), Investigação (Cena de Crime), Etiqueta (Elísio)"
            />
          </div>
        </div>

        <!-- RASTREADORES: VITALIDADE, FDV, HUMANIDADE, FOME E POTÊNCIA DO SANGUE -->
        <div class="trackers-grid">
          <!-- VITALIDADE -->
          <div class="tracker-card">
            <div style="display: flex; justify-content: space-between; align-items: center">
              <h3>Vitalidade (Máx: {{ maxHealth }})</h3>
              <span class="text-muted" style="font-size: 0.75rem">□ → / → X</span>
            </div>
            <p class="text-muted" style="font-size: 0.78rem">
              Calculado por Vigor ({{ char.attributes.vigor }}) + 3 + Fortitude/Bônus:
              <input v-model.number="char.healthBonus" type="number" min="0" max="10" style="width: 52px; padding: 2px 4px" />
            </p>
            <div class="boxes-row">
              <span
                v-for="(state, idx) in healthBoxes"
                :key="idx"
                class="v5-box"
                :class="{ superficial: state === 1, aggravated: state === 2 }"
                @click="cycleBox(char.healthStates, idx)"
              >
                {{ state === 0 ? '' : state === 1 ? '/' : 'X' }}
              </span>
            </div>
            <p v-if="isHealthImpaired" class="text-blood" style="font-size: 0.78rem; margin-top: 5px; font-weight: 700">
              ⚠️ Debilitado: -2 dados em paradas físicas!
            </p>
          </div>

          <!-- FORÇA DE VONTADE -->
          <div class="tracker-card">
            <div style="display: flex; justify-content: space-between; align-items: center">
              <h3>Força de Vontade (Máx: {{ maxWillpower }})</h3>
              <span class="text-muted" style="font-size: 0.75rem">□ → / → X</span>
            </div>
            <p class="text-muted" style="font-size: 0.78rem">
              Autocontrole ({{ char.attributes.autocontrole }}) + Determinação ({{ char.attributes.determinacao }})
            </p>
            <div class="boxes-row">
              <span
                v-for="(state, idx) in willpowerBoxes"
                :key="idx"
                class="v5-box"
                :class="{ superficial: state === 1, aggravated: state === 2 }"
                @click="cycleBox(char.willpowerStates, idx)"
              >
                {{ state === 0 ? '' : state === 1 ? '/' : 'X' }}
              </span>
            </div>
            <p v-if="isWillpowerImpaired" class="text-blood" style="font-size: 0.78rem; margin-top: 5px; font-weight: 700">
              ⚠️ Abalado: -2 dados em paradas sociais/mentais!
            </p>
          </div>

          <!-- HUMANIDADE & MÁCULAS -->
          <div class="tracker-card">
            <div style="display: flex; justify-content: space-between; align-items: center">
              <h3>Humanidade ({{ char.humanity }}) &amp; Máculas ({{ char.stains }})</h3>
            </div>
            <div style="display: flex; gap: 8px; margin-top: 0.4rem">
              <div class="field-group">
                <label>Humanidade</label>
                <input v-model.number="char.humanity" type="number" min="0" max="10" />
              </div>
              <div class="field-group">
                <label>Máculas</label>
                <input v-model.number="char.stains" type="number" min="0" max="10" />
              </div>
            </div>
            <div class="boxes-row">
              <span
                v-for="n in 10"
                :key="n"
                class="v5-box"
                :class="{ 'humanity-filled': n <= char.humanity, superficial: n > 10 - char.stains }"
              >
                {{ n <= char.humanity ? '●' : n > 10 - char.stains ? '/' : '' }}
              </span>
            </div>
          </div>

          <!-- FOME & POTÊNCIA DO SANGUE -->
          <div class="tracker-card">
            <h3>Fome ({{ char.hunger }}/5) &amp; Potência do Sangue</h3>
            <div class="boxes-row" style="margin-bottom: 0.5rem">
              <span
                v-for="n in 5"
                :key="n"
                class="v5-box"
                :class="{ 'hunger-filled': n <= char.hunger }"
                @click="char.hunger = n === char.hunger ? n - 1 : n"
              >
                {{ n }}
              </span>
            </div>
            <div style="display: flex; gap: 8px; align-items: center">
              <div class="field-group" style="width: 90px">
                <label>Pot. Sangue</label>
                <input v-model.number="char.bloodPotency" type="number" min="0" max="6" />
              </div>
              <div style="font-size: 0.78rem">
                <div><strong>Ímpeto:</strong> <span class="text-emerald">{{ currentBloodPotency.surge }}</span></div>
                <div><strong>Cura:</strong> {{ currentBloodPotency.mend }} | <strong>Perdição:</strong> {{ currentBloodPotency.baneSev }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- DISCIPLINAS, VANTAGENS, CONVICÇÕES E XP -->
        <div class="grid-cards">
          <div class="sheet-box">
            <h3>Disciplinas &amp; Poderes Conhecidos</h3>
            <textarea
              v-model="char.disciplinesText"
              rows="6"
              placeholder="Ex:&#10;• Auspícios ●● (Sentidos Aguçados, Premonição)&#10;• Celeridade ●● (Graça Felina, Rapidez)&#10;• Presença ● (Fascínio)"
            ></textarea>
          </div>

          <div class="sheet-box">
            <h3>Antecedentes, Méritos, Defeitos &amp; Loresheets</h3>
            <textarea
              v-model="char.meritsText"
              rows="6"
              placeholder="Ex:&#10;• Recursos ●●&#10;• Refúgio ●● (Apartamento no Centro)&#10;• Rebanho ●●&#10;• Defeito: Inimigo (●) — Caçador local"
            ></textarea>
          </div>

          <div class="sheet-box">
            <h3>Convicções, Pilares &amp; Experiência (XP)</h3>
            <div style="display: flex; gap: 8px; margin-bottom: 0.6rem">
              <div class="field-group">
                <label>XP Total</label>
                <input v-model.number="char.xpTotal" type="number" min="0" />
              </div>
              <div class="field-group">
                <label>XP Gasta</label>
                <input v-model.number="char.xpSpent" type="number" min="0" />
              </div>
              <div class="field-group">
                <label>XP Livre</label>
                <input :value="char.xpTotal - char.xpSpent" type="number" disabled />
              </div>
            </div>
            <textarea
              v-model="char.tenetsText"
              rows="4"
              placeholder="Convicções e Pilares (mortais que ancoram sua Humanidade) + Notas de sessão..."
            ></textarea>
          </div>
        </div>
      </section>

      <!-- ===================================================================
           ABA 1: MEU TURNO & REGRAS ESSENCIAIS
           =================================================================== -->
      <section v-if="activeTab === 'regras' || searchQuery">
        <h2>Regras Essenciais do Jogador — Vampiro: A Máscara 5ª Edição</h2>
        <div class="callout-box">
          <strong>Regra de Ouro da Parada de Dados:</strong> Some <code>Atributo + Habilidade</code>. Substitua dados normais por
          <strong>Dados de Fome</strong> iguais à sua Fome atual (0 a 5). Resultados <strong>6 a 9</strong> = 1 Sucesso;
          <strong>Par de 10s</strong> = 4 Sucessos (Crítico). Se um 10 do par estiver num Dado de Fome = <strong>Crítico Bagunçado</strong>.
          Se você falhar no teste e houver um <strong>1</strong> num Dado de Fome = <strong>Falha Bestial</strong>.
        </div>

        <div class="grid-cards">
          <article class="card">
            <div class="card-header"><h3>🩸 Uso de Sangue &amp; Checagens</h3></div>
            <ul>
              <li><strong>Despertar ao Pôr do Sol:</strong> 1 Checagem de Sangue obrigatória toda noite.</li>
              <li><strong>Ímpeto de Sangue (Blood Surge):</strong> 1 Checagem de Sangue adiciona dados extras a uma única rolagem (conforme Potência do Sangue).</li>
              <li><strong>Curar Dano Superficial:</strong> 1 Checagem de Sangue por turno cura caixas conforme Potência do Sangue.</li>
              <li><strong>Curar Dano Agravado:</strong> Custa 3 Checagens de Sangue ao despertar (máximo 1 caixa por noite).</li>
              <li><strong>Rubor da Vida:</strong> 1 Checagem torna a pele quente e corada por 1 cena (essencial para passar por humano).</li>
            </ul>
          </article>

          <article class="card">
            <div class="card-header"><h3>⚔️ Combate &amp; Dano</h3></div>
            <ul>
              <li><strong>Disputa de Combate:</strong> Atacante e Defensor rolam simultaneamente (ex: <code>Destreza + Armas Brancas</code> vs <code>Destreza + Esportes</code>).</li>
              <li><strong>Cálculo de Dano:</strong> Margem de vitórias + Bônus da Arma = Dano <strong>Superficial</strong>.</li>
              <li><strong>Regra da Metade:</strong> Todo dano Superficial é dividido por 2 (arredondado para cima) antes de ser marcado na Vitalidade.</li>
              <li><strong>Fogo, Luz Solar &amp; Garras:</strong> Causam dano <strong>Agravado</strong> direto (não dividido pela metade).</li>
              <li><strong>Estaca no Coração:</strong> Exige mirar no coração (-2 dados) e causar 5+ de dano líquido; paralisa o vampiro imediatamente.</li>
            </ul>
          </article>

          <article class="card">
            <div class="card-header"><h3>🔥 Força de Vontade, Frenesi &amp; Remorso</h3></div>
            <ul>
              <li><strong>Rerrolar com FdV:</strong> Gaste 1 ponto de Força de Vontade (dano Superficial) para rerrolar até <strong>3 dados normais</strong> (nunca Dados de Fome).</li>
              <li><strong>Vitória a Qualquer Custo:</strong> Se falhar por 1 sucesso, pode aceitar o sucesso ao custo de 1 Mácula ou Compulsão.</li>
              <li><strong>Resistir ao Frenesi:</strong> Role <code>Força de Vontade atual + 1/3 da Humanidade</code>.</li>
              <li><strong>Teste de Remorso (Fim de Sessão):</strong> Role 1d10 para cada caixa vazia na trilha de Humanidade (sem ponto nem Mácula). Se tirar ao menos um 6+, mantém a Humanidade e limpa as Máculas.</li>
            </ul>
          </article>
        </div>
      </section>

      <!-- ===================================================================
           ABA 2: OS 13 CLÃS + CAITIFF & SANGUE-FRACO
           =================================================================== -->
      <section v-if="activeTab === 'clas' || searchQuery">
        <h2>Os 13 Clãs Principais, Caitiff &amp; Sangue-Fraco ({{ filteredClans.length }})</h2>
        <div class="grid-cards">
          <article v-for="clan in filteredClans" :key="clan.name" class="card">
            <div class="card-header">
              <h3>{{ clan.name }}</h3>
              <span class="text-muted" style="font-size: 0.76rem">{{ clan.nick }}</span>
            </div>
            <p style="font-size: 0.85rem; margin-bottom: 0.45rem; color: var(--text-muted)">{{ clan.archetype }}</p>
            <ul>
              <li><strong>Disciplinas:</strong> <span class="text-blood">{{ clan.disciplines }}</span></li>
              <li><strong>Perdição:</strong> {{ clan.bane }}</li>
              <li><strong>Compulsão:</strong> {{ clan.compulsion }}</li>
            </ul>
          </article>
        </div>
      </section>

      <!-- ===================================================================
           ABA 3: TIPOS DE PREDADOR & CRIAÇÃO DE PERSONAGEM
           =================================================================== -->
      <section v-if="activeTab === 'predadores' || searchQuery">
        <h2>Passo a Passo: Criação de Personagem (Neófito V5)</h2>
        <div class="callout-box">
          <strong>Distribuição Padrão de Criação:</strong>
          <strong>Atributos:</strong> 1 atributo em 4; 3 atributos em 3; 4 atributos em 2; 1 atributo em 1. •
          <strong>Habilidades:</strong> <em>Pau pra toda obra</em> (1 em 3, 8 em 2, 10 em 1), <em>Equilibrado</em> (3 em 3, 5 em 2, 7 em 1) ou <em>Especialista</em> (1 em 4, 3 em 3, 3 em 2, 3 em 1). •
          <strong>Disciplinas:</strong> 2 pontos em uma Disciplina de Clã e 1 ponto em outra. •
          <strong>Vantagens:</strong> 7 pontos em Méritos/Antecedentes e 2 pontos obrigatórios em Defeitos. •
          <strong>Humanidade Inicial:</strong> 7 (modificada pelo Tipo de Predador).
        </div>

        <h2>Tipos de Predador ({{ filteredPredators.length }})</h2>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Tipo de Predador</th>
                <th>Estilo de Caça</th>
                <th>Especialização (+1)</th>
                <th>Disciplina (+1)</th>
                <th>Vantagens, Defeitos &amp; Humanidade</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in filteredPredators" :key="p.name">
                <td><strong class="text-gold">{{ p.name }}</strong></td>
                <td>{{ p.style }}</td>
                <td>{{ p.spec }}</td>
                <td class="text-blood">{{ p.disc }}</td>
                <td>{{ p.bonus }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ===================================================================
           ABA 4: AS 12 DISCIPLINAS, RITUAIS & ALQUIMIA
           =================================================================== -->
      <section v-if="activeTab === 'disciplinas' || searchQuery">
        <h2>As 12 Disciplinas, Rituais &amp; Alquimia Sangue-Fraco ({{ filteredPowers.length }})</h2>
        <div style="display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 1rem">
          <select v-model="selectedDiscipline" style="max-width: 280px">
            <option value="ALL">Todas as 12 Disciplinas</option>
            <option v-for="d in uniqueDisciplines" :key="d" :value="d">{{ d }}</option>
          </select>
          <select v-model="selectedLevel" style="max-width: 200px">
            <option value="ALL">Todos os Níveis (1–5)</option>
            <option v-for="lvl in [1, 2, 3, 4, 5]" :key="lvl" :value="String(lvl)">Nível {{ lvl }}</option>
          </select>
        </div>

        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Disciplina</th>
                <th>Nível</th>
                <th>Poder / Ritual / Fórmula</th>
                <th>Custo</th>
                <th>Parada de Dados</th>
                <th>Efeito Mecânico</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="pw in filteredPowers" :key="pw.disc + pw.name">
                <td class="text-blood"><strong>{{ pw.disc }}</strong></td>
                <td class="text-gold"><strong>{{ pw.level }}</strong></td>
                <td><strong>{{ pw.name }}</strong></td>
                <td>{{ pw.cost }}</td>
                <td style="font-size: 0.8rem">{{ pw.dice }}</td>
                <td>{{ pw.desc }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ===================================================================
           ABA 5: VANTAGENS, DEFEITOS & LORESHEETS
           =================================================================== -->
      <section v-if="activeTab === 'vantagens' || searchQuery">
        <h2>Antecedentes, Méritos, Defeitos &amp; Loresheets ({{ filteredMerits.length }})</h2>
        <div class="grid-cards">
          <article v-for="m in filteredMerits" :key="m.name" class="card">
            <div class="card-header">
              <h3>{{ m.name }}</h3>
              <span class="text-blood" style="font-size: 0.76rem; font-weight: 700">{{ m.cat }}</span>
            </div>
            <p style="font-size: 0.88rem">{{ m.desc }}</p>
          </article>
        </div>
      </section>

      <!-- ===================================================================
           ABA 6: GLOSSÁRIO & SIGLAS
           =================================================================== -->
      <section v-if="activeTab === 'glossario' || searchQuery">
        <h2>Glossário &amp; Termos Essenciais de V5</h2>
        <div class="grid-cards">
          <article v-for="g in filteredGlossary" :key="g.code" class="card">
            <div class="card-header">
              <h3>{{ g.full }}</h3>
              <span class="text-blood" style="font-size: 0.78rem; font-weight: 700">{{ g.code }}</span>
            </div>
            <p style="font-size: 0.88rem">{{ g.desc }}</p>
          </article>
        </div>
      </section>
    </main>

    <footer>
      Vampiro: A Máscara (5ª Edição / V5) — Guia Completo do Jogador &amp; Ficha Interativa em Vue 3 + Vite.
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import {
  GLOSSARY,
  ATTRIBUTE_GROUPS,
  SKILL_GROUPS,
  CLANS,
  PREDATOR_TYPES,
  ALL_DISCIPLINE_POWERS,
  MERITS_FLAWS_LORESHEETS,
  BLOOD_POTENCY_DATA
} from './data/v5PlayerData.js'

const activeTab = ref('ficha')
const searchQuery = ref('')
const saveStatus = ref('Alterações salvas automaticamente no navegador. Use Exportar JSON para backup.')
const fileInput = ref(null)

function selectTab(tab) {
  searchQuery.value = ''
  activeTab.value = tab
}

// ESTADO PADRÃO DA FICHA
function defaultCharacter() {
  return {
    name: '',
    concept: '',
    chronicle: '',
    clan: 'Toreador',
    predator: 'Siren (Sereia)',
    generationSire: '12ª Geração',
    ambition: '',
    desire: '',
    attributes: {
      forca: 2,
      destreza: 3,
      vigor: 2,
      carisma: 4,
      manipulacao: 3,
      autocontrole: 2,
      inteligencia: 2,
      raciocinio: 3,
      determinacao: 1
    },
    skills: {
      armasBrancas: 0,
      armasDeFogo: 1,
      atletismo: 2,
      briga: 0,
      conducao: 1,
      furtividade: 2,
      ladroagem: 0,
      oficios: 0,
      sobrevivencia: 0,
      empatiaComAnimais: 0,
      etiqueta: 3,
      intimidacao: 0,
      labia: 2,
      lideranca: 1,
      manha: 1,
      performance: 3,
      persuasao: 3,
      sagacidade: 2,
      academicos: 2,
      ciencias: 0,
      financas: 1,
      investigacao: 1,
      medicina: 0,
      ocultismo: 1,
      percepcao: 2,
      politica: 1,
      tecnologia: 1
    },
    specialties: '',
    healthBonus: 0,
    healthStates: Array(15).fill(0),
    willpowerStates: Array(15).fill(0),
    humanity: 7,
    stains: 0,
    hunger: 1,
    bloodPotency: 1,
    disciplinesText: '',
    meritsText: '',
    tenetsText: '',
    xpTotal: 0,
    xpSpent: 0
  }
}

const char = ref(defaultCharacter())

const flatAttributes = computed(() => ATTRIBUTE_GROUPS.flatMap((g) => g.items))
const flatSkills = computed(() => SKILL_GROUPS.flatMap((g) => g.items))

const maxHealth = computed(() => Math.min(15, Math.max(3, (char.value.attributes.vigor || 1) + 3 + (char.value.healthBonus || 0))))
const healthBoxes = computed(() => char.value.healthStates.slice(0, maxHealth.value))
const isHealthImpaired = computed(() => healthBoxes.value.every((v) => v > 0))

const maxWillpower = computed(() =>
  Math.min(15, Math.max(2, (char.value.attributes.autocontrole || 1) + (char.value.attributes.determinacao || 1)))
)
const willpowerBoxes = computed(() => char.value.willpowerStates.slice(0, maxWillpower.value))
const isWillpowerImpaired = computed(() => willpowerBoxes.value.every((v) => v > 0))

const currentBloodPotency = computed(() => {
  const lvl = Math.max(0, Math.min(6, char.value.bloodPotency || 0))
  return BLOOD_POTENCY_DATA[lvl] || BLOOD_POTENCY_DATA[1]
})

function setDot(obj, key, n) {
  obj[key] = obj[key] === n ? n - 1 : n
}

function cycleBox(arr, idx) {
  arr[idx] = (arr[idx] + 1) % 3
}

// ROLADOR INTEGRADO NA FICHA
const selectedAttrKey = ref('carisma')
const selectedSkillKey = ref('persuasao')
const rollMod = ref(0)
const sheetRoll = ref(null)

const computedPool = computed(() => {
  const a = selectedAttrKey.value ? char.value.attributes[selectedAttrKey.value] || 0 : 0
  const s = selectedSkillKey.value ? char.value.skills[selectedSkillKey.value] || 0 : 0
  return Math.max(1, a + s + (rollMod.value || 0))
})

const rerollableIndices = computed(() => {
  if (!sheetRoll.value) return []
  return sheetRoll.value.dice
    .map((d, idx) => (!d.isHunger && d.val < 6 ? idx : -1))
    .filter((i) => i !== -1)
})

function rollD10() {
  return Math.floor(Math.random() * 10) + 1
}

function evaluatePool(diceArr) {
  let tens = 0
  let hungerTens = 0
  let normalSuc = 0
  let hungerOnes = 0

  diceArr.forEach((d) => {
    if (d.val === 10) {
      tens++
      if (d.isHunger) hungerTens++
    } else if (d.val >= 6) {
      normalSuc++
    }
    if (d.isHunger && d.val === 1) hungerOnes++
  })

  const pairs = Math.floor(tens / 2)
  const successes = pairs * 4 + (tens % 2) + normalSuc
  let status = 'normal'
  if (pairs > 0 && hungerTens > 0) status = 'messy'
  else if (hungerOnes > 0) status = 'bestial'

  sheetRoll.value = { dice: diceArr, successes, status }
}

function rollFromSheet() {
  const total = computedPool.value
  const hungerCount = Math.min(total, char.value.hunger || 0)
  const normalCount = Math.max(0, total - hungerCount)
  const dice = []
  for (let i = 0; i < normalCount; i++) dice.push({ val: rollD10(), isHunger: false })
  for (let i = 0; i < hungerCount; i++) dice.push({ val: rollD10(), isHunger: true })
  evaluatePool(dice)
}

function rerollSheetWillpower() {
  if (!sheetRoll.value || rerollableIndices.value.length === 0) return
  const updated = sheetRoll.value.dice.map((d) => ({ ...d }))
  rerollableIndices.value.slice(0, 3).forEach((idx) => {
    updated[idx].val = rollD10()
  })
  evaluatePool(updated)
}

function rouseCheckSheet() {
  const val = rollD10()
  if (val >= 6) {
    alert(`🎲 Checagem de Sangue: [${val}] — Sucesso! Fome permanece em ${char.value.hunger}.`)
  } else {
    if (char.value.hunger < 5) {
      char.value.hunger++
      alert(`🩸 Checagem de Sangue: [${val}] — Falha! Fome aumentou para ${char.value.hunger}.`)
    } else {
      alert(`☠️ Checagem de Sangue: [${val}] com Fome 5! Teste Frenesi de Fome imediatamente!`)
    }
  }
}

// FILTROS DO GUIA
const selectedDiscipline = ref('ALL')
const selectedLevel = ref('ALL')
const uniqueDisciplines = computed(() => [...new Set(ALL_DISCIPLINE_POWERS.map((p) => p.disc))])

const filteredClans = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  if (!q) return CLANS
  return CLANS.filter((c) => `${c.name} ${c.nick} ${c.archetype} ${c.disciplines} ${c.bane} ${c.compulsion}`.toLowerCase().includes(q))
})

const filteredPredators = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  if (!q) return PREDATOR_TYPES
  return PREDATOR_TYPES.filter((p) => `${p.name} ${p.style} ${p.spec} ${p.disc} ${p.bonus}`.toLowerCase().includes(q))
})

const filteredPowers = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  return ALL_DISCIPLINE_POWERS.filter((p) => {
    if (selectedDiscipline.value !== 'ALL' && p.disc !== selectedDiscipline.value) return false
    if (selectedLevel.value !== 'ALL' && String(p.level) !== selectedLevel.value) return false
    if (!q) return true
    return `${p.disc} ${p.name} ${p.desc} ${p.dice}`.toLowerCase().includes(q)
  })
})

const filteredMerits = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  if (!q) return MERITS_FLAWS_LORESHEETS
  return MERITS_FLAWS_LORESHEETS.filter((m) => `${m.cat} ${m.name} ${m.desc}`.toLowerCase().includes(q))
})

const filteredGlossary = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  if (!q) return GLOSSARY
  return GLOSSARY.filter((g) => `${g.code} ${g.full} ${g.desc}`.toLowerCase().includes(q))
})

// PERSISTÊNCIA LOCALSTORAGE + JSON + PDF
const STORAGE_KEY = 'v5_ficha_personagem_v1'

function saveCharacter(manual = false) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(char.value))
    const now = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    saveStatus.value = `✅ Ficha salva automaticamente no navegador (${now}).`
    if (manual) alert('Ficha salva com sucesso neste navegador!')
  } catch (e) {
    console.error(e)
  }
}

watch(
  char,
  () => {
    saveCharacter(false)
  },
  { deep: true }
)

function exportJson() {
  const slug = (char.value.name || 'vampiro-v5').trim().toLowerCase().replace(/\s+/g, '-')
  const blob = new Blob([JSON.stringify(char.value, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${slug}.json`
  a.click()
  URL.revokeObjectURL(url)
}

function triggerImport() {
  if (fileInput.value) fileInput.value.click()
}

function importJson(e) {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (evt) => {
    try {
      const parsed = JSON.parse(evt.target.result)
      char.value = { ...defaultCharacter(), ...parsed }
      saveCharacter(false)
      alert('Ficha importada com sucesso!')
    } catch {
      alert('Arquivo JSON inválido.')
    }
  }
  reader.readAsText(file)
  e.target.value = ''
}

function printSheet() {
  window.print()
}

function resetCharacter() {
  if (confirm('Tem certeza que deseja limpar todos os campos da ficha?')) {
    localStorage.removeItem(STORAGE_KEY)
    char.value = defaultCharacter()
  }
}

onMounted(() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      char.value = { ...defaultCharacter(), ...JSON.parse(raw) }
    }
  } catch {
    char.value = defaultCharacter()
  }
})
</script>
