import type { LibraryItem } from '../types/media'

// Conteúdo ilustrativo usado apenas quando o Supabase ainda não está configurado.
export const demoLibrary: LibraryItem[] = [
  { id:'anime-21', mal_id:21, kind:'anime', title:'One Piece', image:'https://cdn.myanimelist.net/images/anime/1244/138851l.jpg', synopsis:'A aventura de Monkey D. Luffy e sua tripulação em busca do maior tesouro do mundo.', total_count:null, progress:42, status:'Em andamento', score:10, year:1999, genres:['Aventura','Fantasia'] },
  { id:'manga-2', mal_id:2, kind:'manga', title:'Berserk', image:'https://cdn.myanimelist.net/images/manga/1/157897l.jpg', synopsis:'A jornada sombria de Guts em um mundo de fantasia medieval.', total_count:42, progress:18, status:'Em andamento', score:10, year:1989, genres:['Ação','Fantasia'] },
  { id:'anime-40748', mal_id:40748, kind:'anime', title:'Jujutsu Kaisen', image:'https://cdn.myanimelist.net/images/anime/1171/109222l.jpg', synopsis:'Yuji Itadori entra no mundo das maldições.', total_count:24, progress:24, status:'Concluído', score:9, year:2020, genres:['Ação','Sobrenatural'] },
  { id:'manga-13', mal_id:13, kind:'manga', title:'One Piece', image:'https://cdn.myanimelist.net/images/manga/2/253146l.jpg', synopsis:'A saga dos piratas do Chapéu de Palha.', total_count:null, progress:35, status:'Em andamento', score:10, year:1997, genres:['Aventura','Fantasia'] },
  { id:'anime-52991', mal_id:52991, kind:'anime', title:'Sousou no Frieren', image:'https://cdn.myanimelist.net/images/anime/1015/138006l.jpg', synopsis:'Uma maga elfa revisita as memórias de sua jornada.', total_count:28, progress:0, status:'Quero consumir', score:null, year:2023, genres:['Aventura','Drama','Fantasia'] },
]
