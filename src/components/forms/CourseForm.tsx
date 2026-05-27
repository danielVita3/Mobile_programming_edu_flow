import React, { useState } from 'react';
import { Course } from '../../types';
import { useApp } from '../../store/AppContext';

interface Props {
  initial?: Partial<Course>;
  onClose: () => void;
}

export const CourseForm: React.FC<Props> = ({ initial = {}, onClose }) => {
  const { addCourse, updateCourse, courses } = useApp();
  const [name, setName] = useState(initial.name || '');
  const [professor, setProfessor] = useState(initial.professor || '');
  const [semester, setSemester] = useState(initial.semester || '');
  const [cfu, setCfu] = useState(initial.cfu || 6);
  const [description, setDescription] = useState(initial.description || '');

  const isEdit = !!initial.id;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Course = {
      id: isEdit ? (initial.id as string) : Date.now().toString(),
      name,
      professor,
      semester,
      cfu,
      description,
      status: (initial.status || 'da-iniziare') as any,
      progress: initial.progress || 0,
      color: initial.color || '#006a61'
    };

    if (isEdit) updateCourse(payload);
    else addCourse(payload);

    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="font-display text-title-sm font-bold">{isEdit ? 'Modifica corso' : 'Nuovo corso'}</h3>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Nome corso" className="w-full p-2 border rounded" />
      <input value={professor} onChange={e => setProfessor(e.target.value)} placeholder="Docente" className="w-full p-2 border rounded" />
      <input value={semester} onChange={e => setSemester(e.target.value)} placeholder="Semestre" className="w-full p-2 border rounded" />
      <input type="number" value={cfu} onChange={e => setCfu(Number(e.target.value))} placeholder="CFU" className="w-full p-2 border rounded" />
      <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Descrizione" className="w-full p-2 border rounded" />
      <div className="flex gap-2 justify-end">
        <button type="button" onClick={onClose} className="px-4 py-2 rounded border">Annulla</button>
        <button type="submit" className="px-4 py-2 rounded bg-primary text-on-primary">Salva</button>
      </div>
    </form>
  );
};

export default CourseForm;
