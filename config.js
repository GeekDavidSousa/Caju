// Só precisas de mexer neste ficheiro.
const CONFIG = {
  titulo: "Achas que nos conheces?",
  musica: { ficheiro: "assets/musica.mp3", capa: "assets/capa.jpg", titulo: "Nome da música", artista: "Artista" },
  personagens: [
    { nome: "A Dorminhoca", emoji: "😴", stats: { Sono: 10, Drama: 4, Fome: 6, Teimosia: 5, Pontualidade: 2 } },
    { nome: "A Rainha do Drama", emoji: "🎭", stats: { Sono: 5, Drama: 10, Fome: 5, Teimosia: 8, Pontualidade: 4 } },
    { nome: "A Esfomeada", emoji: "🍟", stats: { Sono: 6, Drama: 6, Fome: 10, Teimosia: 6, Pontualidade: 5 } }
  ],
  // A PRIMEIRA opção é sempre a certa (o jogo baralha a ordem).
  // todas: true -> só avança depois de carregar em todas.
  perguntas: [
    { p: "Quem mandou a primeira mensagem?", o: ["Eu", "Tu", "O teu dedo escorregou"] },
    { p: "Quem é o mais bonito dos dois?", o: ["O David, sem discussão", "Eu", "Empate técnico"] },
    { p: "Quanto tempo demoras a responder-me?", o: ["3 a 5 dias úteis", "Respondo na hora", "Sou super rápida"] },
    { p: "Qual é a minha comida preferida?", o: ["Francesinha", "Sushi", "Pizza", "Bitoque"] },
    { p: "Onde foi o nosso primeiro encontro?", o: ["Sítio certo", "Sítio errado", "Outro sítio errado"] },
    { p: "O que mais gostas em mim?", o: ["O sorriso", "O sentido de humor", "A modéstia", "O pacote completo"], todas: true },
    { p: "Quem tem sempre razão?", o: ["Eu", "Tu", "Depende do dia"] },
    { p: "Quem adormece primeiro numa chamada?", o: ["Tu", "Eu", "O telemóvel"] },
    { p: "Peço-te uma batata frita. O que fazes?", o: ["Dás-me a maior", "Finges que não ouviste", "Mandas-me pedir as minhas"] },
    { p: "Depois disto tudo, o que me deves?", o: ["Um café", "Nada", "Um bloqueio"] }
  ],
  trolls: ["ERRADO. Que vergonha 💀", "Nem a tentar acertavas pior.", "Vou fingir que não vi isso.", "Volta à casa de partida, génio."],
  mensagem: "Passaste no teste (finalmente). Escreve aqui a tua mensagem.",
  fotos: ["assets/foto1.jpeg", "assets/foto2.jpeg", "assets/foto3.jpeg", "assets/foto4.jpeg"]
};
