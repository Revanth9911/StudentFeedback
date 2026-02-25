import { createContext, useContext, useState } from 'react';
import { INITIAL_FORMS, INITIAL_RESPONSES, COURSES, INSTRUCTORS } from '../data/initialData';

const FeedbackContext = createContext(null);

const loadFromStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

const saveToStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export function FeedbackProvider({ children }) {
  const [forms, setForms] = useState(() => loadFromStorage('fbsys_forms', INITIAL_FORMS));
  const [responses, setResponses] = useState(() => loadFromStorage('fbsys_responses', INITIAL_RESPONSES));

  // ---------- FORM OPERATIONS ----------
  const createForm = (formData) => {
    const newForm = {
      ...formData,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
      isActive: true,
    };
    const updated = [...forms, newForm];
    setForms(updated);
    saveToStorage('fbsys_forms', updated);
    return newForm;
  };

  const updateForm = (id, updates) => {
    const updated = forms.map(f => f.id === id ? { ...f, ...updates } : f);
    setForms(updated);
    saveToStorage('fbsys_forms', updated);
  };

  const deleteForm = (id) => {
    const updated = forms.filter(f => f.id !== id);
    setForms(updated);
    saveToStorage('fbsys_forms', updated);
    const updatedRes = responses.filter(r => r.formId !== id);
    setResponses(updatedRes);
    saveToStorage('fbsys_responses', updatedRes);
  };

  const toggleFormStatus = (id) => {
    const updated = forms.map(f => f.id === id ? { ...f, isActive: !f.isActive } : f);
    setForms(updated);
    saveToStorage('fbsys_forms', updated);
  };

  // ---------- RESPONSE OPERATIONS ----------
  const submitResponse = (formId, studentId, answers) => {
    const newResponse = {
      id: Date.now(),
      formId,
      studentId,
      submittedAt: new Date().toISOString().split('T')[0],
      answers,
    };
    const updated = [...responses, newResponse];
    setResponses(updated);
    saveToStorage('fbsys_responses', updated);
    return newResponse;
  };

  const hasStudentResponded = (formId, studentId) => {
    return responses.some(r => r.formId === formId && r.studentId === studentId);
  };

  // ---------- ANALYTICS HELPERS ----------
  const getFormResponses = (formId) => responses.filter(r => r.formId === formId);

  const getAverageRatings = (formId) => {
    const form = forms.find(f => f.id === formId);
    if (!form) return [];
    const formResponses = getFormResponses(formId);
    if (formResponses.length === 0) return form.questions.filter(q => q.type === 'rating').map(q => ({ ...q, avg: 0, count: 0 }));
    return form.questions
      .filter(q => q.type === 'rating')
      .map(q => {
        const vals = formResponses.map(r => r.answers.find(a => a.qId === q.id)?.value).filter(v => typeof v === 'number');
        const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
        return { ...q, avg: parseFloat(avg.toFixed(2)), count: vals.length };
      });
  };

  const getTextResponses = (formId) => {
    const form = forms.find(f => f.id === formId);
    if (!form) return [];
    const formResponses = getFormResponses(formId);
    return form.questions
      .filter(q => q.type === 'text')
      .map(q => ({
        ...q,
        responses: formResponses.map(r => r.answers.find(a => a.qId === q.id)?.value).filter(Boolean),
      }));
  };

  const getRatingDistribution = (formId, questionId) => {
    const formResponses = getFormResponses(formId);
    const dist = [1, 2, 3, 4, 5].map(star => ({
      star,
      count: formResponses.filter(r => r.answers.find(a => a.qId === questionId && a.value === star)).length,
    }));
    return dist;
  };

  const getOverallStats = () => {
    const totalForms = forms.length;
    const activeForms = forms.filter(f => f.isActive).length;
    const totalResponses = responses.length;
    const avgRating = (() => {
      const allRatings = responses.flatMap(r => r.answers.filter(a => typeof a.value === 'number').map(a => a.value));
      return allRatings.length ? (allRatings.reduce((a, b) => a + b, 0) / allRatings.length).toFixed(1) : '0.0';
    })();
    return { totalForms, activeForms, totalResponses, avgRating };
  };

  return (
    <FeedbackContext.Provider value={{
      forms, courses: COURSES, instructors: INSTRUCTORS,
      createForm, updateForm, deleteForm, toggleFormStatus,
      responses, submitResponse, hasStudentResponded,
      getFormResponses, getAverageRatings, getTextResponses,
      getRatingDistribution, getOverallStats,
    }}>
      {children}
    </FeedbackContext.Provider>
  );
}

export const useFeedback = () => useContext(FeedbackContext);
