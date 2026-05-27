import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Modal } from '../components/ui/Modal';
import { CourseForm } from '../components/forms/CourseForm';
import { Course } from '../types';

export const Courses: React.FC = () => {
  const { courses } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                         c.professor.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || c.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="relative">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50">search</span>
        <input 
          type="text" 
          placeholder="Cerca corsi, docenti..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-surface-container-lowest border border-outline-variant rounded-full py-3 pl-11 pr-4 font-display text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto hide-scrollbar -mx-4 px-4">
        {['all', 'da-iniziare', 'in-corso', 'completato'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "whitespace-nowrap px-4 py-1.5 rounded-full font-display text-label-lg transition-all",
              filter === f 
                ? "bg-primary text-on-primary shadow-md" 
                : "bg-surface-container-lowest border border-outline-variant text-on-surface-variant"
            )}
          >
            {f === 'all' ? 'Tutti' : f.charAt(0).toUpperCase() + f.slice(1).replace('-', ' ')}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredCourses.map((course) => (
          <div 
            key={course.id}
            className="bg-surface-container-lowest p-4 rounded-xl border border-surface-container-high card-shadow flex flex-col gap-1 active:scale-[0.98] transition-transform"
          >
            <div className="flex justify-between items-start">
              <span className={cn(
                "px-2 py-0.5 rounded font-display text-[10px] font-bold uppercase",
                course.status === 'in-corso' ? "bg-secondary/10 text-secondary" :
                course.status === 'da-iniziare' ? "bg-on-surface-variant/10 text-on-surface-variant" :
                "bg-tertiary/10 text-tertiary"
              )}>
                {course.status.replace('-', ' ')}
              </span>
              <div className="flex items-center gap-2">
                <button onClick={() => setEditingCourse(course)} className="text-on-surface-variant"><span className="material-symbols-outlined">edit</span></button>
                <button className="text-on-surface-variant"><span className="material-symbols-outlined">more_vert</span></button>
              </div>
            </div>
            
            <h3 className="font-display text-title-sm font-bold text-on-surface">{course.name}</h3>
            <p className="text-body-sm text-on-surface-variant mb-3">{course.professor}</p>
            
            <div className="flex justify-between items-center text-body-sm mb-1.5">
              <span className="text-on-surface-variant">{course.semester}</span>
              <span className="font-display font-medium text-primary">{course.cfu} CFU</span>
            </div>
            
            <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-700"
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>
            <div className="text-right mt-1">
              <span className="font-display text-[10px] font-bold text-on-surface-variant">{course.progress}% Completato</span>
            </div>
          </div>
        ))}
      </div>

      <button onClick={() => setIsAddOpen(true)} className="fixed bottom-28 right-6 w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform z-40">
        <span className="material-symbols-outlined text-[32px]">add</span>
      </button>

      <Modal open={isAddOpen} onClose={() => setIsAddOpen(false)}>
        <CourseForm onClose={() => setIsAddOpen(false)} />
      </Modal>

      <Modal open={!!editingCourse} onClose={() => setEditingCourse(null)}>
        {editingCourse && <CourseForm initial={editingCourse} onClose={() => setEditingCourse(null)} />}
      </Modal>
    </motion.div>
  );
};
