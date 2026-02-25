import { useFeedback } from '../../context/FeedbackContext';

export default function AdminCourses() {
  const { courses, instructors, forms, responses } = useFeedback();

  const getFormCount = (instructorId) => forms.filter(f => f.type === 'instructor' && f.targetId === instructorId).length;
  const getCourseFormCount = (courseId) => forms.filter(f => f.type === 'course' && f.targetId === courseId).length;
  const getCourseResponseCount = (courseId) =>
    responses.filter(r => forms.find(f => f.id === r.formId && f.type === 'course' && f.targetId === courseId)).length;

  const getInstructor = (id) => instructors.find(i => i.id === id);

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Courses & Instructors</div>
        <div className="page-subtitle">Overview of all courses and faculty members</div>
      </div>

      <div className="grid-2" style={{ gap: 24, alignItems: 'start' }}>
        {/* Courses */}
        <div>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 12, color: 'var(--text-secondary)' }}>
            📚 Courses ({courses.length})
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {courses.map(course => {
              const instructor = getInstructor(course.instructorId);
              return (
                <div key={course.id} className="card card-sm">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{course.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 1 }}>{course.code} · {course.semester}</div>
                    </div>
                    <span className="badge badge-info">{course.credits} credits</span>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
                    <span className="badge badge-gray">🏛 {course.department}</span>
                    <span className="badge badge-purple">👨‍🏫 {instructor?.name || 'Unknown'}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text-muted)' }}>
                    <span>📋 {getCourseFormCount(course.id)} form{getCourseFormCount(course.id) !== 1 ? 's' : ''}</span>
                    <span>📨 {getCourseResponseCount(course.id)} response{getCourseResponseCount(course.id) !== 1 ? 's' : ''}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Instructors */}
        <div>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 12, color: 'var(--text-secondary)' }}>
            👨‍🏫 Instructors ({instructors.length})
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {instructors.map(instructor => {
              const instructorCourses = courses.filter(c => c.instructorId === instructor.id);
              return (
                <div key={instructor.id} className="card card-sm">
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div className="avatar avatar-lg">{instructor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{instructor.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
                        {instructor.department} · {instructor.email}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        {instructorCourses.map(c => (
                          <span key={c.id} className="badge badge-gray" style={{ width: 'fit-content' }}>📚 {c.name} ({c.code})</span>
                        ))}
                      </div>
                      <div style={{ marginTop: 8, fontSize: 12, color: 'var(--text-muted)' }}>
                        📋 {getFormCount(instructor.id)} evaluation form{getFormCount(instructor.id) !== 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
