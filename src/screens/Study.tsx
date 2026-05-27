import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PomodoroTimer } from '../components/features/PomodoroTimer';
import { useApp } from '../store/AppContext';
import { format, parseISO } from 'date-fns';
import { it } from 'date-fns/locale';
import { cn } from '../lib/utils';
import { Modal } from '../components/ui/Modal';
import { TaskForm } from '../components/forms/TaskForm';

export const Study: React.FC = () => {
  const { tasks, courses } = useApp();
  const getCourseName = (id: string) => courses.find(c => c.id === id)?.name || 'Generale';
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<any | null>(null);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <section className="space-y-3">
        <h2 className="font-display text-title-sm font-bold text-on-surface">Pomodoro Timer</h2>
        <PomodoroTimer />
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-title-sm font-bold text-on-surface">Attività e Obiettivi</h2>
        <div className="space-y-3">
          {tasks.map((task) => (
            <div 
              key={task.id}
              className="bg-surface-container-lowest p-4 rounded-xl border border-surface-container-high card-shadow flex gap-4 items-center"
            >
              <button 
                className={cn(
                  "w-6 h-6 border-2 rounded-md flex items-center justify-center transition-colors",
                  task.isCompleted ? "bg-primary border-primary text-on-primary" : "border-outline-variant"
                )}
              >
                {task.isCompleted && <span className="material-symbols-outlined text-sm">check</span>}
              </button>
              <div className="flex-1">
                <h4 className={cn("font-display text-body-md font-bold text-on-surface", task.isCompleted && "line-through opacity-50")}>
                  {task.title}
                </h4>
                <div className="flex items-center gap-3 mt-1 underline-none">
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase px-2 py-0.5 bg-surface-container rounded-full">
                    {getCourseName(task.courseId)}
                  </span>
                  <span className={cn(
                    "font-display text-[10px] font-bold uppercase",
                    task.priority === 'alta' ? "text-error" : "text-secondary"
                  )}>
                    Priorità {task.priority}
                  </span>
                </div>
              </div>
              <button onClick={() => setEditingTask(task)} className="text-on-surface-variant"><span className="material-symbols-outlined">edit</span></button>
            </div>
          ))}
          {tasks.length === 0 && <div className="text-center py-10 text-on-surface-variant italic">Nessuna attività pianificata.</div>}
        </div>
      </section>

      <button onClick={() => setIsAddOpen(true)} className="fixed bottom-28 right-6 w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform z-40">
        <span className="material-symbols-outlined text-[32px]">add</span>
      </button>

      <Modal open={isAddOpen} onClose={() => setIsAddOpen(false)}>
        <TaskForm onClose={() => setIsAddOpen(false)} />
      </Modal>
      <Modal open={!!editingTask} onClose={() => setEditingTask(null)}>
        {editingTask && <TaskForm initial={editingTask} onClose={() => setEditingTask(null)} />}
      </Modal>
    </motion.div>
  );
};
