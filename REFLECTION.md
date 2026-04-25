# Reflection — Online Education Platform

## Architectural Choices

The key architectural choice was to use React 18 with functional components and hooks, breaking the app into three main sections: layout (Sidebar, Footer), UI components (CourseCard, ProgressBar, Modal, Loader) and page components (Home, Courses, CourseDetail, Dashboard, Profile). This aligns with industry standards and ensures maintainability.
The Context API with useReducer was preferred state management over Redux or Zustand, as the app's needs - tracking enrolment, progress, profile updates, and notifications - were easily handled by React's built-in features without the extra dependency.
React Router v6 handles client-side routing for five pages, with URL parameters for course search and category so that users can share search and filtered results via a URL.
Custom hook useCourses encapsulates all the fetch-and-filter logic using useMemo to keep the Courses page component clean and avoid repeating logic throughout the code.

## Challenges Faced and Solutions
Challenge 1 - Async data without a server: The project brief called for loading and error states, implying async data. This required mock data returned inside functions returning Promises that resolve after a `setTimeout`. This simulates the behaviour of an API, enabling the skeleton loading UI and error messages to work as intended, even without a backend.

Challenge 2 - Accessible and keyboard-friendly modal: Creating an accessible modal with keyboard support was more complex than it might seem. A simple implementation that shows/hides the modal via CSS alone is not accessible for screen-readers or keyboard users. The solution uses an `Escape` key listener, body scroll lock, `role` and `aria-modal` attributes, and programmatic focus on close button on mount (using `useRef` and `setTimeout`). This meets WCAG 2.1 focus management requirements.

Challenge 3 - Adaptive sidebar on Courses page: The filter sidebar on the Courses page needed to be responsive and required some CSS grid strategising. On the desktop, the sidebar is a fixed-width column `280px` to the left of the course grid. On mobile it becomes a button and expands using `display: none / display: flex`. The sidebar is made "sticky" to keep it in sight as users browse through a long list of courses, enhancing the user experience.

Challenge 4 - Validation of forms with good UX: The Profile page needed to have robust validation without being annoying. This was achieved with "validate on blur, re-validate on change once touched". This allows users to load the page without being immediately inundated with validation errors, but to get feedback as soon as they have started editing the form. Errors are associated with their inputs via `aria-describedby` and indicated as invalid via `aria-invalid` for accessibility.


## Industry relevance of the application

The Online Education Platform project speaks to the problems that exist in frontend engineering groups in edtech - one of the fastest-growing areas in tech. Coursera, Udemy, and LinkedIn Learning are just a few examples of platforms that use React-based component-centric development, global state centralisation and responsive layout to reach millions of learners. This project creates a complete education platform, showing the entire process of frontend development: modelling data, handling asynchronous data, designing components, managing state, ensuring accessibility, and designing for responsiveness.

The app is purposefully designed so that, with minor changes to the data fetch calls, the mock data could be replaced by REST API calls to the data source in the `src/data/mockData.js` and two fetch functions. All the other components interact with the data via the hook and context APIs, and the code is production-ready. API boundaries like this are common industry practice.


