import { createContext, useContext, useReducer, useCallback } from 'react';
import { currentUser as defaultUser } from '../data/mockData';

const initialState = {
  user: { ...defaultUser },
  enrolledCourses: new Set(defaultUser.enrolledCourses),
  completedCourses: new Set(defaultUser.completedCourses),
  progress: { ...defaultUser.progress },
  notifications: [],
};

function appReducer(state, action) {
  switch (action.type) {
    case 'ENROLL_COURSE': {
      const enrolled = new Set(state.enrolledCourses);
      enrolled.add(action.payload);
      return {
        ...state,
        enrolledCourses: enrolled,
        progress: { ...state.progress, [action.payload]: 0 },
        notifications: [
          { id: Date.now(), message: 'Successfully enrolled! 🎉', type: 'success' },
          ...state.notifications,
        ],
      };
    }
    case 'UPDATE_PROGRESS': {
      const { courseId, percent } = action.payload;
      const newProgress = { ...state.progress, [courseId]: percent };
      const completed = new Set(state.completedCourses);
      if (percent >= 100) completed.add(courseId);
      return {
        ...state,
        progress: newProgress,
        completedCourses: completed,
      };
    }
    case 'UPDATE_PROFILE': {
      return {
        ...state,
        user: { ...state.user, ...action.payload },
        notifications: [
          { id: Date.now(), message: 'Profile updated successfully!', type: 'success' },
          ...state.notifications,
        ],
      };
    }
    case 'DISMISS_NOTIFICATION': {
      return {
        ...state,
        notifications: state.notifications.filter((n) => n.id !== action.payload),
      };
    }
    default:
      return state;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const enrollCourse = useCallback((courseId) => {
    if (!state.enrolledCourses.has(courseId)) {
      dispatch({ type: 'ENROLL_COURSE', payload: courseId });
    }
  }, [state.enrolledCourses]);

  const updateProgress = useCallback((courseId, percent) => {
    dispatch({ type: 'UPDATE_PROGRESS', payload: { courseId, percent } });
  }, []);

  const updateProfile = useCallback((profileData) => {
    dispatch({ type: 'UPDATE_PROFILE', payload: profileData });
  }, []);

  const dismissNotification = useCallback((id) => {
    dispatch({ type: 'DISMISS_NOTIFICATION', payload: id });
  }, []);

  const isEnrolled = useCallback(
    (courseId) => state.enrolledCourses.has(courseId),
    [state.enrolledCourses]
  );

  const isCompleted = useCallback(
    (courseId) => state.completedCourses.has(courseId),
    [state.completedCourses]
  );

  const getCourseProgress = useCallback(
    (courseId) => state.progress[courseId] ?? 0,
    [state.progress]
  );

  return (
    <AppContext.Provider
      value={{
        user: state.user,
        enrolledCourses: state.enrolledCourses,
        completedCourses: state.completedCourses,
        progress: state.progress,
        notifications: state.notifications,
        enrollCourse,
        updateProgress,
        updateProfile,
        dismissNotification,
        isEnrolled,
        isCompleted,
        getCourseProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
