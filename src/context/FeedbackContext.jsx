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
      allowAnonymous: formData.allowAnonymous || false,
      category: formData.category || 'General',
      priority: formData.priority || 'medium',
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
  const submitResponse = (formId, studentId, answers, isAnonymous = false) => {
    const newResponse = {
      id: Date.now(),
      formId,
      studentId: isAnonymous ? null : studentId,
      isAnonymous,
      submittedAt: new Date().toISOString().split('T')[0],
      timeSpent: 0,
      answers,
    };
    const updated = [...responses, newResponse];
    setResponses(updated);
    saveToStorage('fbsys_responses', updated);
    return newResponse;
  };

  const hasStudentResponded = (formId, studentId) => {
    return responses.some(r => r.formId === formId && r.studentId === studentId && !r.isAnonymous);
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

  // ---------- ENHANCED ANALYTICS ----------
  const getCategoryAnalytics = (formId) => {
    const form = forms.find(f => f.id === formId);
    if (!form || !form.questions[0]?.category) return [];
    
    const categories = [...new Set(form.questions.map(q => q.category))];
    return categories.map(cat => {
      const catQuestions = form.questions.filter(q => q.category === cat && q.type === 'rating');
      const categoryRatings = catQuestions.map(q => getAverageRatings(formId).find(r => r.id === q.id));
      const avgCategoryRating = categoryRatings.filter(r => r).reduce((sum, r) => sum + r.avg, 0) / categoryRatings.filter(r => r).length;
      return { category: cat, avg: parseFloat(avgCategoryRating.toFixed(2)), questions: catQuestions };
    });
  };

  const getSentimentLevel = (avgRating) => {
    if (avgRating >= 4.5) return { level: 'Excellent', color: 'excellent', icon: '😍' };
    if (avgRating >= 4) return { level: 'Good', color: 'good', icon: '😊' };
    if (avgRating >= 3) return { level: 'Average', color: 'average', icon: '😐' };
    if (avgRating >= 2) return { level: 'Poor', color: 'poor', icon: '😞' };
    return { level: 'Critical', color: 'critical', icon: '😠' };
  };

  const getResponseQuality = (formId, responseId) => {
    const response = responses.find(r => r.id === responseId && r.formId === formId);
    if (!response) return null;
    const form = forms.find(f => f.id === formId);
    const requiredAnswered = response.answers.filter(a => form.questions.find(q => q.id === a.qId && q.required)).length;
    const allAnswered = response.answers.length;
    const completness = (allAnswered / form.questions.length) * 100;
    return {
      completeness: Math.round(completness),
      hasText: response.answers.some(a => typeof a.value === 'string' && a.value.length > 0),
      quality: completness >= 80 ? 'complete' : completness >= 50 ? 'partial' : 'incomplete',
    };
  };

  const getComparativeAnalytics = (formIds) => {
    return formIds.map(fId => {
      const form = forms.find(f => f.id === fId);
      const stats = getOverallStats();
      const formResponses = getFormResponses(fId);
      const setAvg = (() => {
        const allRatings = formResponses.flatMap(r => r.answers.filter(a => typeof a.value === 'number').map(a => a.value));
        return allRatings.length ? (allRatings.reduce((a, b) => a + b, 0) / allRatings.length).toFixed(1) : '0.0';
      })();
      return {
        formId: fId,
        title: form?.title || '',
        responseCount: formResponses.length,
        avgRating: setAvg,
        sentiment: getSentimentLevel(setAvg),
      };
    });
  };

  const exportResponsesAsCSV = (formId) => {
    const form = forms.find(f => f.id === formId);
    const formResponses = getFormResponses(formId);
    if (!form || formResponses.length === 0) return null;

    let csv = `Form: ${form.title}\nDate Exported: ${new Date().toLocaleDateString()}\n\n`;
    csv += `Question,Type,Average Rating,Response Count\n`;
    
    form.questions.forEach(q => {
      if (q.type === 'rating') {
        const ratings = getAverageRatings(formId).find(r => r.id === q.id);
        csv += `"${q.text}","rating",${ratings?.avg || 0},${ratings?.count || 0}\n`;
      }
    });

    csv += `\n\nDetailed Responses:\n`;
    csv += `Student ID,Is Anonymous,Submitted Date,Time Spent (s)\n`;
    formResponses.forEach(r => {
      csv += `${r.studentId || 'Anonymous'},${r.isAnonymous},${r.submittedAt},${r.timeSpent || 0}\n`;
    });

    return csv;
  };

  const getFilteredResponses = (formId, filters = {}) => {
    let filtered = getFormResponses(formId);
    if (filters.anonymous !== undefined) filtered = filtered.filter(r => r.isAnonymous === filters.anonymous);
    if (filters.dateFrom) filtered = filtered.filter(r => new Date(r.submittedAt) >= new Date(filters.dateFrom));
    if (filters.dateTo) filtered = filtered.filter(r => new Date(r.submittedAt) <= new Date(filters.dateTo));
    return filtered;
  };

  const getForms = (status = null) => {
    if (status === 'active') return forms.filter(f => f.isActive);
    if (status === 'inactive') return forms.filter(f => !f.isActive);
    return forms;
  };

  return (
    <FeedbackContext.Provider value={{
      forms, courses: COURSES, instructors: INSTRUCTORS,
      createForm, updateForm, deleteForm, toggleFormStatus,
      responses, submitResponse, hasStudentResponded,
      getFormResponses, getAverageRatings, getTextResponses,
      getRatingDistribution, getOverallStats,
      getCategoryAnalytics, getSentimentLevel, getResponseQuality,
      getComparativeAnalytics, exportResponsesAsCSV, getFilteredResponses,
      getForms,
    }}>
      {children}
    </FeedbackContext.Provider>
  );
}

export const useFeedback = () => useContext(FeedbackContext);