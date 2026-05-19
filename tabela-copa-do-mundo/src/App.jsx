import { useState } from 'react'
import './App.css'

function App() {

  const selecoes = [
    { id: 1, nome: 'México', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 1, posicao: 1 },
    { id: 2, nome: 'Coréia do Sul', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 1, posicao: 2 },
    { id: 3, nome: 'África do Sul', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 1, posicao: 3 },
    { id: 4, nome: 'Tchéquia', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 1, posicao: 4 },
    { id: 5, nome: 'Canadá', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 2, posicao: 1},
    { id: 6, nome: 'Bósnia e Herzegovina', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 2, posicao: 2 },
    { id: 7, nome: 'Catar', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 2, posicao: 3 },
    { id: 8, nome: 'Suiça', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 2, posicao: 4 },
    { id: 9, nome: 'Brasil', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 3, posicao: 1 },
    { id: 10, nome: 'Haiti', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 3, posicao: 2 },
    { id: 11, nome: 'Marrocos', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 3, posicao: 3 },
    { id: 12, nome: 'Escócia', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 3, posicao: 4 },
    { id: 13, nome: 'Estados Unidos', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 4, posicao: 1 },
    { id: 14, nome: 'Austrália', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 4, posicao: 2 },
    { id: 15, nome: 'Paraguai', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 4, posicao: 3 },
    { id: 16, nome: 'Turquia', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 4, posicao: 4 },
    { id: 17, nome: 'Alemanha', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 5, posicao: 1 },
    { id: 18, nome: 'Curaçao', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 5, posicao: 2 },
    { id: 19, nome: 'Costa do Marfim', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 5, posicao: 3 },
    { id: 20, nome: 'Equador', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 5, posicao: 4 },
    { id: 21, nome: 'Países Baixos', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 6, posicao: 1 },
    { id: 22, nome: 'Japão', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 6, posicao: 2 },
    { id: 23, nome: 'Suécia', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 6, posicao: 3 },
    { id: 24, nome: 'Tunísia', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 6, posicao: 4 },
    { id: 25, nome: 'Bélgica', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 7, posicao: 1 },
    { id: 26, nome: 'Irã', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 7, posicao: 2 },
    { id: 27, nome: 'Egito', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 7, posicao: 3 },
    { id: 28, nome: 'Nova Zelândia', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 7, posicao: 4 },
    { id: 29, nome: 'Espanha', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 8, posicao: 1 },
    { id: 30, nome: 'Cabo Verde', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 8, posicao: 2 },
    { id: 31, nome: 'Arábia Saudita', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 8, posicao: 3 },
    { id: 32, nome: 'Uruguai', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 8, posicao: 4 },
    { id: 33, nome: 'França', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 9, posicao: 1 },
    { id: 34, nome: 'Senegal', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 9, posicao: 2 },
    { id: 35, nome: 'Iraque', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 9, posicao: 3 },
    { id: 36, nome: 'Noruega', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 9, posicao: 4 },
    { id: 37, nome: 'Argentina', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 10, posicao: 1 },
    { id: 38, nome: 'Argélia', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 10, posicao: 2 },
    { id: 39, nome: 'Áustria', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 10, posicao: 3 },
    { id: 40, nome: 'Jordânia', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 10, posicao: 4 },
    { id: 41, nome: 'Portugal', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 11, posicao: 1 },
    { id: 42, nome: 'Colômbia', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 11, posicao: 2 },
    { id: 43, nome: 'Uzbequistão', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 11, posicao: 3 },
    { id: 44, nome: 'Congo', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 11, posicao: 4 },
    { id: 45, nome: 'Inglaterra', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 12, posicao: 1 },
    { id: 46, nome: 'Croácia', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 12, posicao: 2 },
    { id: 47, nome: 'Gana', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 12, posicao: 3 },
    { id: 48, nome: 'Panamá', pontos: 0, gols_feitos: 0, gols_sofridos: 0, grupo: 12, posicao: 4 }
  ]

  const grupos = [
    {
      nome: 'Grupo A',
      id: 1,
    },
    {
      nome: 'Grupo B',
      id: 2,
    },
    {
      nome: 'Grupo C',
      id: 3,
    },
    {
      nome: 'Grupo D',
      id: 4
    },
    {
      nome: 'Grupo E',
      id: 5,
    },
    {
      nome: 'Grupo F',
      id: 6,
    },
    {
      nome: 'Grupo G',
      id: 7,
    },
    {
      nome: 'Grupo H',
      id: 8,
    },
    {
      nome: 'Grupo I',
      id: 9,
    },
    {
      nome: 'Grupo J',
      id: 10,
    },
    {
      nome: 'Grupo K',
      id: 11,
    },
    {
      nome: 'Grupo L',
      id: 12,
    }
  ]

  const jogos = [];
  let id = 1;
  
  //fase de grupos
  const selecoesPorGrupo = {};
  selecoes.forEach(sel => {
    if (!selecoesPorGrupo[sel.grupo]) selecoesPorGrupo[sel.grupo] = [];
    selecoesPorGrupo[sel.grupo].push(sel);
  });

  for (let grupoId = 1; grupoId <= 12; grupoId++) {
    const times = selecoesPorGrupo[grupoId];
    if (times.length !== 4) continue;
    const [t1, t2, t3, t4] = times;
    const confrontos = [
      [t1, t2], [t1, t3], [t1, t4],
      [t2, t3], [t2, t4], [t3, t4]
    ];
    for (const [timeA, timeB] of confrontos) {
      jogos.push({
        id: id++,
        selecao_1: timeA.nome,
        selecao_2: timeB.nome,
        gols_selecao_1: null,
        gols_selecao_2: null,
        fase: 'Grupos'
      });
    }
  }

  //16 avos de final
  const dezesseis_avos = [
  { selecao_1: '1A', selecao_2: '2B' }, { selecao_1: '1C', selecao_2: '2D' },
  { selecao_1: '1E', selecao_2: '2F' }, { selecao_1: '1G', selecao_2: '2H' },
  { selecao_1: '1I', selecao_2: '2J' }, { selecao_1: '1K', selecao_2: '2L' },
  { selecao_1: '2A', selecao_2: '1B' }, { selecao_1: '2C', selecao_2: '1D' },
  { selecao_1: '2E', selecao_2: '1F' }, { selecao_1: '2G', selecao_2: '1H' },
  { selecao_1: '2I', selecao_2: '1J' }, { selecao_1: '2K', selecao_2: '1L' },
  { selecao_1: '3A', selecao_2: '3B' }, { selecao_1: '3C', selecao_2: '3D' },
  { selecao_1: '3E', selecao_2: '3F' }, { selecao_1: '3G', selecao_2: '3H' }
];

for (let i = 0; i < dezesseis_avos.length; i++) {
  jogos.push({
    id: id++,
    selecao_1: dezesseis_avos[i].selecao_1,
    selecao_2: dezesseis_avos[i].selecao_2,
    gols_selecao_1: null,
    gols_selecao_2: null,
    fase: 'Dezesseis avos de final'
  });
}

//Oitavas de final
for (let i = 0; i < 8; i++) {
  jogos.push({
    id: id++,
    selecao_1: `Vencedor Dezesseis avos ${2*i+1}`,
    selecao_2: `Vencedor Dezesseis avos ${2*i+2}`,
    gols_selecao_1: null,
    gols_selecao_2: null,
    fase: 'Oitavas de final'
  });
}

//Quartas de final
for (let i = 0; i < 4; i++) {
  jogos.push({
    id: id++,
    selecao_1: `Vencedor Oitavas ${2*i+1}`,
    selecao_2: `Vencedor Oitavas ${2*i+2}`,
    gols_selecao_1: null,
    gols_selecao_2: null,
    fase: 'Quartas de final'
  });
}

//Semis
for (let i = 0; i < 2; i++) {
  jogos.push({
    id: id++,
    selecao_1: `Vencedor Quartas ${2*i+1}`,
    selecao_2: `Vencedor Quartas ${2*i+2}`,
    gols_selecao_1: null,
    gols_selecao_2: null,
    fase: 'Semifinais'
  });
}

// Terceiro lugar
jogos.push({
  id: id++,
  selecao_1: 'Perdedor Semifinal 1',
  selecao_2: 'Perdedor Semifinal 2',
  gols_selecao_1: null,
  gols_selecao_2: null,
  fase: 'Terceiro lugar'
});

// Final
jogos.push({
  id: id++,
  selecao_1: 'Vencedor Semifinal 1',
  selecao_2: 'Vencedor Semifinal 2',
  gols_selecao_1: null,
  gols_selecao_2: null,
  fase: 'Final'
});

console.log(jogos);

  return (
    <>
      <section id="center">
        <h1>Tabela da Copa do Mundo</h1>
        <h2>Grupos</h2>
      </section>
    </>
  )
}

export default App
