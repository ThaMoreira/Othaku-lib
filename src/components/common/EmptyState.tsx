import { Library, Plus } from 'lucide-react'
export function EmptyState({ text, onAdd }: { text: string; onAdd: () => void }) {
  return <div className="empty-state"><div className="empty-icon"><Library size={24}/></div><strong>Seu próximo capítulo começa aqui</strong><p>{text}</p><button className="add-button" onClick={onAdd}><Plus size={16}/> Adicionar obra</button></div>
}
