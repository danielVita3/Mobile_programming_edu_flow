import React, { useState } from 'react';
import { Task } from '../../types';
import { useApp } from '../../store/AppContext';

interface Props {
  initial?: Partial<Task>;
  onClose: () => void;
}

export const TaskForm: React.FC<Props> = ({ initial = {}, onClose }) => {
  const { addTask, updateTask, courses } = useApp();
  const [title, setTitle] = useState(initial.title || '');
  const [description, setDescription] = useState(initial.description || '');
  const [courseId, setCourseId] = useState(initial.courseId || (courses[0]?.id || 'all'));
  const [date, setDate] = useState(initial.date || new Date().toISOString().split('T')[0]);

  const isEdit = !!initial.id;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Task = {
      id: isEdit ? (initial.id as string) : Date.now().toString(),
      title,
      description,
      courseId,
      date,
      priority: (initial.priority || 'media') as any,
      isCompleted: initial.isCompleted || false,
      estimatedTimeMin: initial.estimatedTimeMin || 30,
      actualTimeMin: initial.actualTimeMin || 0,
      note: initial.note || '',
      type: (initial.type || 'attività') as any
    };

    if (isEdit) updateTask(payload);
    else addTask(payload);

    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="font-display text-title-sm font-bold">{isEdit ? 'Modifica attività' : 'Nuova attività'}</h3>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Titolo" className="w-full p-2 border rounded" />
      <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Descrizione" className="w-full p-2 border rounded" />
      <select value={courseId} onChange={e => setCourseId(e.target.value)} className="w-full p-2 border rounded">
        <option value="all">Generale</option>
        {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full p-2 border rounded" />
      <div className="flex gap-2 justify-end">
        <button type="button" onClick={onClose} className="px-4 py-2 rounded border">Annulla</button>
        <button type="submit" className="px-4 py-2 rounded bg-primary text-on-primary">Salva</button>
      </div>
    </form>
  );
};

export default TaskForm;
