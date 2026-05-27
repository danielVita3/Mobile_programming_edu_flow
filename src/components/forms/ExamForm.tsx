import React, { useState } from 'react';
import { Exam } from '../../types';
import { useApp } from '../../store/AppContext';

interface Props {
  initial?: Partial<Exam>;
  onClose: () => void;
}

export const ExamForm: React.FC<Props> = ({ initial = {}, onClose }) => {
  const { addExam, updateExam, courses } = useApp();
  const [title, setTitle] = useState(initial.title || '');
  const [courseId, setCourseId] = useState(initial.courseId || (courses[0]?.id || ''));
  const [date, setDate] = useState(initial.date || '');
  const [type, setType] = useState(initial.type || 'Scritto');

  const isEdit = !!initial.id;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Exam = {
      id: isEdit ? (initial.id as string) : Date.now().toString(),
      title,
      courseId,
      date,
      type,
      priority: (initial.priority || 'media') as any,
      status: (initial.status || 'programmato') as any,
      note: initial.note || '',
      isUpcoming: true
    };

    if (isEdit) updateExam(payload);
    else addExam(payload);

    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="font-display text-title-sm font-bold">{isEdit ? 'Modifica esame' : 'Nuovo esame'}</h3>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Titolo esame" className="w-full p-2 border rounded" />
      <select value={courseId} onChange={e => setCourseId(e.target.value)} className="w-full p-2 border rounded">
        {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full p-2 border rounded" />
      <input value={type} onChange={e => setType(e.target.value)} placeholder="Tipo" className="w-full p-2 border rounded" />
      <div className="flex gap-2 justify-end">
        <button type="button" onClick={onClose} className="px-4 py-2 rounded border">Annulla</button>
        <button type="submit" className="px-4 py-2 rounded bg-primary text-on-primary">Salva</button>
      </div>
    </form>
  );
};

export default ExamForm;
