import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Modal } from '../components/ui/Modal';
import { ExamForm } from '../components/forms/ExamForm';
import { Exam } from '../types';
import { format, isTomorrow, isToday, parseISO } from 'date-fns';
import { it } from 'date-fns/locale';

export const Exams: React.FC = () => {
  const { exams, courses } = useApp();
  const [filter, setFilter] = useState<'Futuri' | 'Completati' | 'Annullati'>('Futuri');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingExam, setEditingExam] = useState<Exam | null>(null);

  const getCourseName = (id: string) => courses.find(c => c.id === id)?.name || 'Corso Sconosciuto';

  const filteredExams = exams.filter(e => {
    if (filter === 'Futuri') return e.status === 'programmato';
    if (filter === 'Completati') return e.status === 'completato';
    return e.status === 'annullato';
  }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const imminentExam = filteredExams.length > 0 && filter === 'Futuri' ? filteredExams[0] : null;

  const formatDate = (dateStr: string) => {
    const d = parseISO(dateStr);
    if (isToday(d)) return 'Oggi';
    if (isTomorrow(d)) return 'Domani';
    return format(d, 'd MMM', { locale: it });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
        {['Futuri', 'Completati', 'Annullati'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={cn(
              "px-5 py-2 rounded-full font-display text-label-lg transition-all",
              filter === f ? "bg-primary text-on-primary shadow-md" : "bg-surface-container-lowest border border-outline-variant text-on-surface-variant"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {imminentExam && (
        <section>
          <div className="flex items-center gap-2 mb-3 text-error">
            <span className="material-symbols-outlined fill text-[20px]">warning</span>
            <h2 className="font-display text-title-sm font-bold">Imminente</h2>
          </div>
          <div className="bg-error-container/30 rounded-xl p-4 border border-error/20 card-shadow relative overflow-hidden group">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-error"></div>
            <div className="flex justify-between items-start mb-3 pl-2">
              <div>
                <span className="bg-error text-on-error font-display text-[10px] px-2 py-0.5 rounded uppercase tracking-wider mb-2 inline-block">Alta Priorità</span>
                <h3 className="font-display text-title-sm font-bold text-on-error-container">{imminentExam.title}</h3>
                <p className="text-body-sm text-on-error-container/80 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">school</span> {getCourseName(imminentExam.courseId)}
                </p>
              </div>
              <div className="text-right text-on-error-container">
                <span className="font-display text-headline-md font-bold leading-none">{formatDate(imminentExam.date)}</span>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="space-y-3">
        <h2 className="font-display text-title-sm font-bold text-on-surface-variant">Esami</h2>
        <div className="space-y-4">
          {filteredExams.map((exam) => (
            <div key={exam.id} className="bg-surface-container-lowest rounded-xl p-4 card-shadow border border-outline-variant/30 flex gap-4">
              <div className="flex flex-col items-center justify-center bg-surface-container rounded-lg px-3 py-2 min-w-[64px] border border-outline-variant/20">
                <span className="font-display text-[10px] text-on-surface-variant uppercase">{format(parseISO(exam.date), 'MMM', { locale: it })}</span>
                <span className="font-display text-headline-md text-primary font-bold leading-tight">{format(parseISO(exam.date), 'dd')}</span>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="font-display text-body-md font-bold text-on-surface">{exam.title}</h3>
                <p className="text-body-sm text-on-surface-variant">{getCourseName(exam.courseId)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setEditingExam(exam)} className="text-on-surface-variant"><span className="material-symbols-outlined">edit</span></button>
              </div>
            </div>
          ))}
          {filteredExams.length === 0 && <div className="text-center py-10 text-on-surface-variant">Nessun esame in questa categoria.</div>}
        </div>
      </section>
      <button onClick={() => setIsAddOpen(true)} className="fixed bottom-28 right-6 w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform z-40">
        <span className="material-symbols-outlined text-[32px]">add</span>
      </button>

      <Modal open={isAddOpen} onClose={() => setIsAddOpen(false)}>
        <ExamForm onClose={() => setIsAddOpen(false)} />
      </Modal>
      <Modal open={!!editingExam} onClose={() => setEditingExam(null)}>
        {editingExam && <ExamForm initial={editingExam} onClose={() => setEditingExam(null)} />}
      </Modal>
    </motion.div>
  );
};
