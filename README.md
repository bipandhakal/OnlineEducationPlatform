#Project overview

Online Education Platform is a production-quality, fully responsive frontend web application built with React 18 and Vite. It simulates a modern online education and training platform where users can discover courses, enrol, track their learning progress, and manage their profile.


#Technology Stack
Tool/Library: React, React Router DOM , Vite, React Context API , CSS Modules (plain), Google Fonts

# Installation instructions

### Prerequisites
- Node.js v18 or later — [Download here](https://nodejs.org/)
- npm (included with Node.js)

### Steps

# 1. Unzip the submission and open the folder
cd OnlineEducationPlatform

# 2. Install all dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open your browser at:
#    http://localhost:5173



#Key Features

1.Multi-Page Navigation
2.Reusable Component Architecture
3.State Management
4.Data Handling
5.User Interaction
6.Form Validation (Profile Page)
7.Responsive Design
8.Accessibility

#Design decisions

The project uses React 18 and Vite, with a left sidebar instead of a navbar so all views are always accessible. The choice of a light blue and white theme was made to show trust and authority, and is appropriate for an educational website. The useReducer and Context API of React were used for state management instead of Redux to reduce the library's size to the essentials, and to manage global state such as enrolments and progress. The course data is stored in mock JSON and fetched in async functions mimicking an API, so the system could easily switch to use a real backend. Forms are validated on blur to prevent unnecessary error messages, and CSS Grid with auto-fill naturally aligns course cards on different screen sizes.


#AI Use Declaration

As required by CIHE's Academic Integrity Policy, the following AI assistance is declared:

- Claude AI was used to assist with structural suggestions and code generation for this assignment.
- Reviewed all generated code, understood the implementation, modified the code, and takes responsibility for the submitted work.
- All architectural decisions, component naming, and design choices reflect the assignment requirements and course learnings.


# References

React Documentation. (2024). React — The library for web and native user interfaces*. https://react.dev

React Router. (2024). React Router v6 documentation. https://reactrouter.com

MDN Web Docs. (2024). ARIA: Accessible Rich Internet Applications. https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA

Vite. (2024). Vite — Next generation frontend tooling. https://vitejs.dev

Nielsen, J., & Molich, R. (1990). Heuristic evaluation of user interfaces. ACM CHI Conference Proceedings. https://doi.org/10.1145/97243.97281

Norman, D. (2013). The design of everyday things (Revised ed.). Basic Books.
