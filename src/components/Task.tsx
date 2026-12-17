import { Pencil, Trash2, Info } from 'lucide-react';
import { useState } from 'react';
import { nazivKategorije, type IzmenaType, type KategorijaType, type VaznostType } from '../App';

type TaskProps = {
  header: string;
  completed: boolean;
  onDelete: () => void;
  onToggle: () => void;
  onSave: (izmena: IzmenaType) => void;
  vaznost: VaznostType;
  rok: string;
  kategorija: KategorijaType;
  kreiran: string;
};

export default function Task({header, completed, onDelete, onToggle, onSave, vaznost, rok, kategorija, kreiran} : TaskProps)  {

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(header);
  const [draftVaznost, setDraftVaznost] = useState<VaznostType>(vaznost);
  const [showDetails, setShowDetails] = useState(false);
  const [draftKategorija, setDraftKategorija] = useState<KategorijaType>(kategorija);
  const [draftRok, setDraftRok] = useState(rok);
  const [showDelete, setShowDelete] = useState(false);


  function zapocniIzmenu() {
    setDraft(header);
    setDraftVaznost(vaznost);
    setDraftKategorija(kategorija);
    setDraftRok(rok);
    setIsEditing(true);
  }

  function sacuvaj() {
    if (draft.trim() === "") return;   
    onSave({header: draft.trim(),
      priority: draftVaznost,
      category: draftKategorija,
      deadline: draftRok,});              
    setIsEditing(false);
  }



 return (
    <div className="task">
      <input type="checkbox" checked={completed} onChange={onToggle} />

      <span className="naslov" style={{ textDecoration: completed ? "line-through" : "none" }}>
        {header}
      </span>
      <span
        className={`oznaka ${vaznost}`}
        data-tip={`Priority: ${vaznost}`}
        aria-label={`Priority: ${vaznost}`}
      />
      <button className="ikona" data-tip="Edit" aria-label="Edit" onClick={zapocniIzmenu}>
        <Pencil size={16} />
      </button>
      <button className="ikona delete-button" data-tip="Delete" aria-label="Delete" onClick={()=>setShowDelete(true)}>
        <Trash2 size={16} />
      </button>
      <button className="ikona" data-tip="Details" aria-label="Details" onClick={() => setShowDetails(true)}>
        <Info size={16} />
      </button>

      {isEditing && (
        <div className="modal-pozadina" onClick={() => setIsEditing(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Edit task</h3>

            <div className="dodaj">
              <div className="grupa">
                <label htmlFor="edit-naslov">Task name:</label>
                <input
                  id="edit-naslov"
                  className="polje"
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  autoFocus
                />

                
              </div>

              <div className="grupa">
                <label htmlFor="edit-vaznost">Priority:</label>
                <select
                  id="edit-vaznost"
                  className="polje izbor"
                  value={draftVaznost}
                  onChange={(e) => setDraftVaznost(e.target.value as VaznostType)}
                >
                  <option value="low">low priority</option>
                  <option value="medium">medium priority</option>
                  <option value="high">high priority</option>
                </select>
              </div>

              <div className="grupa">
                <label htmlFor="edit-kategorija">Category:</label>
                <select
                  id="edit-kategorija"
                  className="polje izbor"
                  value={draftKategorija}
                  onChange={(e) => setDraftKategorija(e.target.value as KategorijaType)}
                >
                  {(Object.keys(nazivKategorije) as KategorijaType[]).map((k) => (
                    <option key={k} value={k}>{nazivKategorije[k]}</option>
                  ))}
                </select>
              </div>

              <div className="grupa">
                <label htmlFor="edit-rok">Deadline (optional):</label>
                <input
                  id="edit-rok"
                  className="polje izbor"
                  type="date"
                  value={draftRok}
                  onChange={(e) => setDraftRok(e.target.value)}
                />
              </div>
            </div>

            <div className="modal-dugmad">
              <button className="sekundarno" onClick={() => setIsEditing(false)}>Cancel</button>
              <button className="dugme-save" onClick={sacuvaj}>Save</button>
            </div>
          </div>
        </div>
      )}

      {showDelete && (
  <div className="modal-pozadina" onClick={() => setShowDelete(false)}>
    <div className="modal" onClick={(e) => e.stopPropagation()}>
      <h3>Delete this task?</h3>
      <p><strong>This action cannot be undone!</strong></p>
<br />
      <p><strong>Name:</strong> {header}</p>
      <p><strong>Status:</strong> {completed ? "Done" : "Active"}</p>
      <p><strong>Priority:</strong> {vaznost}</p>
      <p><strong>Category:</strong> {nazivKategorije[kategorija]}</p>
      <p><strong>Deadline:</strong> {rok || "-"}</p>

      <div className="modal-dugmad">
        <button className="sekundarno" onClick={() => setShowDelete(false)}>
          Cancel
        </button>
        <button
          className="dugme-delete"
          onClick={() => {
            onDelete();
            setShowDelete(false);
          }}
        >
          Delete
        </button>
      </div>
    </div>
  </div>
)}

      {showDetails && (
        <div className="modal-pozadina" onClick={() => setShowDetails(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{header}</h3>
            <p><strong>Status:</strong> {completed ? "Done" : "Active"}</p>
            <p><strong>Priority:</strong> {vaznost}</p>
            <p><strong>Category:</strong> {nazivKategorije[kategorija]}</p>
            <p><strong>Deadline:</strong> {rok || "-"}</p>
            <p>
              <strong>Created:</strong>{" "}
              {new Date(kreiran).toLocaleString("sr-RS", { dateStyle: "medium", timeStyle: "short" })}
            </p>
            <button className="dugme-save" onClick={() => setShowDetails(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}