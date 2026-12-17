import { useState, useEffect } from 'react';
import Task from './components/Task'
import './App.css'



 type TaskType = {
    id: number;
    header: string;
    completed: boolean;
    priority: VaznostType;
    deadline: string;
    category: KategorijaType;
    created: string;
  }

  type FilterType = "svi" | "aktivni" | "uradjeni";
  export type VaznostType = "low" | "medium" | "high";
  export type KategorijaType = "job" | "school" | "house" | "shopping" | "personal" | "other";
  export const nazivKategorije: Record<KategorijaType, string> = {
  job: "Job",
  school: "School",
  house: "House",
  shopping: "Shopping",
  personal: "Personal",
  other: "Other",
};

export type IzmenaType = {
  header: string;
  priority: VaznostType;
  category: KategorijaType;
  deadline: string;
};

type SortType = "none" | "kreiran" | "rok" | "prioritet";
const tezina: Record<VaznostType, number> = { low: 1, medium: 2, high: 3 };


export function App(){

const [rok, setRok] = useState("");
const [kategorija, setKategorija] = useState<KategorijaType>("other");
const [vaznost, setVaznost] = useState<VaznostType>("medium");
const [tekst, setTekst] = useState("");
const [filter, setFilter] = useState<FilterType>("svi");
const [pretraga, setPretraga] = useState("");
const [dodajDugme, setDodajDugme] = useState(true);
const [sortiranje, setSortiranje] = useState<SortType>("none");
const [poruka, setPoruka] = useState("");
const [listaTaskova, setListaTaskova] = useState<TaskType[]>(() => {
const sacuvano = localStorage.getItem("taskovi");

  return sacuvano ? JSON.parse(sacuvano) : [];
});
const listaAktivnihTaskova = listaTaskova.filter(task => task.completed === false);
const listaUradjenihTaskova = listaTaskova.filter(task => task.completed === true);


useEffect(() => {
  localStorage.setItem("taskovi", JSON.stringify(listaTaskova));
}, [listaTaskova]);


 function dodajTask(): void {
  if (tekst.trim() === "") return;
  setListaTaskova(prev => [...prev, { id: Date.now(), header: tekst, completed: false, priority: vaznost, deadline: rok, category: kategorija, created: new Date().toISOString() }]);
  setTekst("");
  setRok("");
  setPoruka("Task added successfully");
}

function obrisiTask(id: number): void {
  setListaTaskova(prev => prev.filter(task => task.id !== id));
}

  function izmeniTask(id: number, izmena: IzmenaType): void {
  setListaTaskova((prev) =>
    prev.map((task) => (task.id === id ? { ...task, ...izmena } : task))
  );
}


  function toggleTask(id: number): void {
  setListaTaskova(prev =>
    prev.map(task => {
      if (task.id === id) {
        return {...task, completed: !task.completed};
        
      }

      return task; 
    })
  );
}

  
  
    const filtriraniTaskovi = (
  filter === "aktivni"
    ? listaAktivnihTaskova
    : filter === "uradjeni"
    ? listaUradjenihTaskova
    : listaTaskova
).filter((task) =>
  task.header.toLowerCase().includes(pretraga.toLowerCase())
);

const prikazaniTaskovi = [...filtriraniTaskovi].sort((a, b) => {
  if (sortiranje === "kreiran") {
    return b.created.localeCompare(a.created);          
  }
  if (sortiranje === "rok") {
    if (a.deadline === "" && b.deadline === "") return 0;
    if (a.deadline === "") return 1;                          
    if (b.deadline === "") return -1;
    return a.deadline.localeCompare(b.deadline);                   
  }
  if (sortiranje === "prioritet") {
    return tezina[b.priority] - tezina[a.priority];        
  }
  return 0;                                              
});

const imaTaskova = (
  filter === "aktivni"
    ? listaAktivnihTaskova
    : filter === "uradjeni"
    ? listaUradjenihTaskova
    : listaTaskova
).length > 0;

useEffect(() => {
  if (!imaTaskova) {
    setSortiranje("none");
  }
}, [imaTaskova]);

useEffect(() => {
  if (poruka === "") return;

  const timer = window.setTimeout(() => setPoruka(""), 2500);
  return () => window.clearTimeout(timer);
}, [poruka]);
  

return (
  <>
    <div className="tabovi">
       <button
    className={dodajDugme ? "tab aktivno" : "tab"}
    onClick={() => setDodajDugme(true)}
  >
    My tasks
  </button>

  <button
    className={!dodajDugme ? "tab aktivno" : "tab"}
    onClick={() => setDodajDugme(false)}
  >
    Add new task
  </button>
 
</div>

{dodajDugme ? (
<>
<br />

 <section className="panel">
     
      <input className="polje" type="text" placeholder="Search tasks"
        value={pretraga} onChange={(e) => setPretraga(e.target.value)} />
                </section>

      <div className="dugmad">
  <button className={filter === "svi" ? "filter aktivno" : "filter"} onClick={() => setFilter("svi")}>All</button>
  <button className={filter === "aktivni" ? "filter aktivno" : "filter"} onClick={() => setFilter("aktivni")}>Active</button>
  <button className={filter === "uradjeni" ? "filter aktivno" : "filter"} onClick={() => setFilter("uradjeni")}>Done</button>


    

      </div>
<br />

<div className="panel-zaglavlje">
  {imaTaskova && (
    <select
      id="sort"
      className="polje izbor-uski"
      value={sortiranje}
      onChange={(e) => setSortiranje(e.target.value as SortType)}
    >
      <option value="none" disabled>Sort by:</option>
      <option value="kreiran">Newest first</option>
      <option value="rok">Deadline (earliest first)</option>
      <option value="prioritet">Priority (high first)</option>
    </select>
  )}
  <h3>My tasks</h3>
</div>


       



      {filtriraniTaskovi.length === 0 && (
  <p className="noTasks">
    {pretraga !== ""
      ? "No tasks match your search"
      : filter === "aktivni"
      ? "There are no active tasks"
      : filter === "uradjeni"
      ? "There are no done tasks"
      : "There are no tasks"}
  </p>
)}

        
      <ul>
          {prikazaniTaskovi.map((task) => (
    <Task
      key={task.id}
      header={task.header}
      completed={task.completed}
      onToggle={() => toggleTask(task.id)}
      onDelete={() => obrisiTask(task.id)}
      onSave={(izmena) => izmeniTask(task.id, izmena)}
      vaznost={task.priority}
      rok={task.deadline}
      kategorija={task.category}
      kreiran={task.created} 
    />
  ))}
      </ul>
</>
) : (
  <>

    <section className="panel">
  <h3>Add task</h3>
  <div className="dodaj">
   

    <div className="grupa">
       <label htmlFor="naslov">Task name:</label>
    <input className="polje" type="text" placeholder="Task name"
      value={tekst} onChange={(e) => setTekst(e.target.value)} /> 
      <label htmlFor="vaznost">Priority:</label>
      <select id="vaznost" className="polje izbor" value={vaznost}
        onChange={(e) => setVaznost(e.target.value as VaznostType)}>
        <option value="low">low priority</option>
        <option value="medium">medium priority</option>
        <option value="high">high priority</option>
      </select>
    </div>

    <div className="grupa">
      <label htmlFor="kategorija">Category:</label>
      <select id="kategorija" className="polje izbor" value={kategorija}
        onChange={(e) => setKategorija(e.target.value as KategorijaType)}>
        {(Object.keys(nazivKategorije) as KategorijaType[]).map((k) => (
          <option key={k} value={k}>{nazivKategorije[k]}</option>
        ))}
      </select>
    </div>

    <div className="grupa">
      <label htmlFor="rok">Deadline (optional):</label>
      <input id="rok" className="polje izbor" type="date"
        value={rok} onChange={(e) => setRok(e.target.value)} min={new Date().toISOString().split("T")[0]}/>
    </div>

    <button className="dugmeAdd" data-tip = 'Add new task' onClick={dodajTask}>+</button>
  </div>
</section>
      </>
      )}
    </>
  );
}