import TodoItem from './TodoItem';
import './TodoList.css';

function TodoList({ taches, changerEtat, supprimerTache }) {
  return (
    <ul className="todo-list">
      {taches.length === 0 ? (
        <p>Aucune tâche pour le moment</p>
      ) : (
        taches.map((tache) => (
          <TodoItem
            key={tache.id}
            tache={tache}
            changerEtat={changerEtat}
            supprimerTache={supprimerTache}
          />
        ))
      )}
    </ul>
  );
}

export default TodoList;