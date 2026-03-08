import './TodoItem.css';

function TodoItem({ tache, changerEtat, supprimerTache }) {
  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={tache.terminee}
        onChange={() => changerEtat(tache.id)}
      />
      <span className={tache.terminee ? "completed" : ""}>
        {tache.texte}
      </span>
      <button onClick={() => supprimerTache(tache.id)}>X</button>
    </li>
  );
}

export default TodoItem;