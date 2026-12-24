# Complete React.js Developer Notes

# 1. Introduction to React

## 1.1 What is React?

React is a JavaScript library used to build interactive user interfaces (UI), especially for web applications.

React allows developers to build applications using small, reusable pieces called components.

## 1.2 Why Do We Use React?

- To build interactive user interfaces.
- To create reusable components.
- To manage application data using state.
- To update the UI when data changes.
- To organize large applications into smaller pieces.
- To simplify frontend development.

## 1.3 How Does React Work?

React uses components to describe what the user interface should look like.

When data changes, React updates the necessary parts of the UI.

React uses a rendering and reconciliation process to determine which updates are needed in the DOM.

---

# 2. React Project Structure

A typical React project created with Vite:

```text
src/
├── assets/
├── components/
├── pages/
├── hooks/
├── context/
├── services/
├── App.tsx
├── main.tsx
└── index.css

public/
package.json
tsconfig.json
vite.config.ts
```

### Important folders

- `components/`: Reusable UI components.
- `pages/`: Application pages.
- `hooks/`: Custom React Hooks.
- `context/`: Shared application state.
- `services/`: API and external service logic.
- `assets/`: Images, icons and other static assets.
- `public/`: Public files served directly.

---

# 3. JSX and TSX

## 3.1 What is JSX?

JSX stands for JavaScript XML.

It is a syntax extension that allows developers to write HTML-like code inside JavaScript.

### Example

```jsx
function App() {
  return (
    <div>
      <h1>Hello React</h1>
      <p>Learning JSX</p>
    </div>
  );
}
```

## 3.2 What is TSX?

TSX is TypeScript combined with JSX.

It allows developers to write React components using TypeScript.

### Example

```tsx
function App() {
  const username: string = "Jackson";

  return <h1>Hello, {username}</h1>;
}
```

## 3.3 Why Do We Use JSX and TSX?

- To write UI using familiar HTML-like syntax.
- To combine UI and component logic.
- To make components easier to read.
- TSX also provides TypeScript type checking.

---

# 4. React Components

## 4.1 What is a Component?

A component is a reusable and independent piece of a user interface.

Examples:
- Navbar
- Sidebar
- Button
- Footer
- User Profile
- Login Form

## 4.2 Functional Components

Functional components are JavaScript or TypeScript functions that return React elements.

### Example

```tsx
function Welcome() {
  return <h1>Welcome to React</h1>;
}

export default Welcome;
```

## 4.3 Component Reusability

A component can be used multiple times in different parts of an application.

```tsx
function Button() {
  return <button>Click Me</button>;
}

function App() {
  return (
    <>
      <Button />
      <Button />
      <Button />
    </>
  );
}
```

## 4.4 Why Do We Use Components?

- Code reusability.
- Better organization.
- Easier maintenance.
- Separation of responsibilities.
- Easier testing.

---

# 5. Props

## 5.1 What are Props?

Props (properties) are data passed from a parent component to a child component.

Props allow components to receive information and customize their behavior.

### Example with TypeScript

```tsx
interface UserProps {
  name: string;
  age: number;
}

function User({ name, age }: UserProps) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{age}</p>
    </div>
  );
}

export default User;
```

Using the component:

```tsx
<User name="Jackson" age={20} />
```

## 5.2 Why Do We Use Props?

- To pass data between components.
- To make components reusable.
- To customize component content.
- To avoid repeating the same code.

## 5.3 Important Note

Props are read-only. A child component should not directly modify props received from its parent.

---

# 6. State

## 6.1 What is State?

State is data managed by a React component that can change over time.

When state changes, React schedules a re-render so the UI can display the updated data.

## 6.2 Why Do We Use State?

- To store changing data.
- To update the UI based on user actions.
- To manage forms.
- To control menus and modals.
- To manage application interactions.

### Example

```tsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState<number>(0);

  return (
    <div>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default Counter;
```

---

# 7. Event Handling

## 7.1 What is Event Handling?

Event handling allows React applications to respond to user actions.

Examples:
- Clicking a button.
- Typing in an input.
- Submitting a form.
- Selecting an option.

### Example

```tsx
function App() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <button onClick={handleClick}>
      Click Me
    </button>
  );
}
```

## 7.2 Why Do We Use Event Handling?

To make applications interactive and respond to user actions.

## 7.3 Common React Events

- `onClick`
- `onChange`
- `onSubmit`
- `onMouseEnter`
- `onMouseLeave`
- `onKeyDown`
- `onFocus`
- `onBlur`

---

# 8. Conditional Rendering

## 8.1 What is Conditional Rendering?

Conditional rendering means displaying different UI elements depending on a condition.

### Example

```tsx
interface Props {
  isLoggedIn: boolean;
}

function UserStatus({ isLoggedIn }: Props) {
  return (
    <div>
      {isLoggedIn ? (
        <h2>Welcome Back!</h2>
      ) : (
        <h2>Please Login</h2>
      )}
    </div>
  );
}
```

## 8.2 Why Do We Use It?

- To show or hide elements.
- To display authentication status.
- To show loading messages.
- To display error messages.
- To handle different application states.

---

# 9. Rendering Lists and Keys

## 9.1 What is List Rendering?

List rendering allows developers to display multiple elements using an array of data.

### Example

```tsx
function Users() {
  const users = ["Jackson", "John", "Mary"];

  return (
    <ul>
      {users.map((user) => (
        <li key={user}>{user}</li>
      ))}
    </ul>
  );
}
```

## 9.2 What is a Key?

A key is a unique identifier React uses to track items in a rendered list.

## 9.3 Why Do We Use Keys?

- To help React identify list items.
- To update lists correctly.
- To reduce unnecessary DOM changes.
- To prevent rendering-related bugs.

Use stable unique IDs as keys when possible.

---

# 10. React Hooks

## 10.1 What are React Hooks?

Hooks are special React functions that allow functional components to use React features such as state, context, references and effects.

Hooks must be called at the top level of React function components or custom Hooks, not inside loops, conditions or nested functions.

## 10.2 Why Do We Use Hooks?

- To manage component state.
- To perform side effects.
- To share logic between components.
- To access context.
- To work with DOM references.
- To improve code organization.

## 10.3 Built-in React Hooks

### 10.3.1 useState

**What is it?**

`useState` is a Hook used to add state to a functional component.

**Why do we use it?**

To store and update values that affect the UI.

```tsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

### 10.3.2 useEffect

**What is it?**

`useEffect` is a Hook used to synchronize a component with external systems.

Examples:
- Fetching data from an API.
- Subscribing to external events.
- Managing timers.
- Working with browser APIs.

**Example:**

```tsx
import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState<string[]>([]);

  useEffect(() => {
    document.title = "Users Page";

    setUsers(["Jackson", "John"]);
  }, []);

  return (
    <div>
      {users.map((user) => (
        <p key={user}>{user}</p>
      ))}
    </div>
  );
}
```

### 10.3.3 useContext

**What is it?**

`useContext` allows components to read values from React Context without passing props through every intermediate component.

**Why do we use it?**

- Authentication information.
- Theme settings.
- Language preferences.
- Shared application data.

### 10.3.4 useRef

**What is it?**

`useRef` stores a value that remains between renders without causing a re-render when it changes.

It can also reference DOM elements.

**Why do we use it?**

- Accessing input elements.
- Managing focus.
- Storing timer IDs.
- Keeping mutable values between renders.

### 10.3.5 useReducer

**What is it?**

`useReducer` manages state using a reducer function and dispatched actions.

**Why do we use it?**

It is useful when state logic is more complex or involves multiple related updates.

### 10.3.6 useMemo

**What is it?**

`useMemo` caches the result of a calculation between renders until its dependencies change.

**Why do we use it?**

To avoid repeating expensive calculations unnecessarily.

### 10.3.7 useCallback

**What is it?**

`useCallback` caches a function definition between renders until its dependencies change.

**Why do we use it?**

It can help avoid unnecessary function changes, especially when working with memoized child components.

### 10.3.8 useLayoutEffect

**What is it?**

`useLayoutEffect` runs after DOM changes but before the browser paints the updated screen.

**Why do we use it?**

For DOM measurements and layout adjustments that must happen before the screen is painted.

### 10.3.9 useId

**What is it?**

`useId` generates unique IDs for accessibility relationships.

**Why do we use it?**

To connect labels and form elements correctly.

### 10.3.10 useTransition

**What is it?**

`useTransition` allows some state updates to be marked as non-urgent.

**Why do we use it?**

To keep the interface responsive during expensive UI updates.

### 10.3.11 useDeferredValue

**What is it?**

`useDeferredValue` allows a part of the UI to use a deferred version of a value.

**Why do we use it?**

To keep urgent interactions responsive while less urgent UI updates happen later.

### 10.3.12 useSyncExternalStore

**What is it?**

A Hook for subscribing to an external store and reading its snapshots.

**Why do we use it?**

When integrating React with external state management systems.

### 10.3.13 useImperativeHandle

**What is it?**

A Hook that customizes the value exposed through a component ref.

**Why do we use it?**

To expose a limited set of imperative methods to a parent component.

### 10.3.14 useActionState

**What is it?**

A Hook that manages state based on the result of an action.

**Why do we use it?**

To manage action results, pending states and form-related actions.

### 10.3.15 useOptimistic

**What is it?**

A Hook that allows the UI to display an optimistic state while an action is being processed.

**Why do we use it?**

To make interfaces feel responsive while waiting for a server response.

### 10.3.16 use

**What is it?**

`use` is a React API that reads a resource such as a Promise or Context during rendering.

**Why do we use it?**

To integrate asynchronous resources and context into React rendering.

Unlike ordinary Hooks, `use` has different calling rules and can be used in conditions and loops.

---

# 11. Custom Hooks

## 11.1 What are Custom Hooks?

Custom Hooks are JavaScript or TypeScript functions that allow developers to reuse stateful React logic between components.

A custom Hook name must start with `use`.

### Example

```tsx
import { useState } from "react";

function useCounter() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount((previous) => previous + 1);
  };

  return { count, increase };
}
```

Using the custom Hook:

```tsx
function Counter() {
  const { count, increase } = useCounter();

  return (
    <button onClick={increase}>
      {count}
    </button>
  );
}
```

## 11.2 Why Do We Use Custom Hooks?

- To reuse logic.
- To avoid repeating code.
- To separate logic from UI.
- To make components easier to maintain.

---

# 12. Forms in React

## 12.1 What are Forms?

Forms allow users to enter and submit information.

Examples:
- Login forms.
- Registration forms.
- Contact forms.
- Profile update forms.

## 12.2 Controlled Components

A controlled input is an input whose value is managed by React state.

```tsx
import { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");

  return (
    <input
      type="email"
      value={email}
      onChange={(event) => setEmail(event.target.value)}
      placeholder="Enter email"
    />
  );
}
```

## 12.3 Why Do We Use Controlled Components?

- To manage input values.
- To validate form data.
- To respond to user input.
- To control form submission.

---

# 13. React Context API

## 13.1 What is Context API?

Context API is a React feature that allows data to be shared between components without manually passing props through every level.

### Example

```tsx
import { createContext, useContext } from "react";

const ThemeContext = createContext("light");

function Child() {
  const theme = useContext(ThemeContext);

  return <h2>Current theme: {theme}</h2>;
}

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Child />
    </ThemeContext.Provider>
  );
}
```

## 13.2 Why Do We Use Context API?

- To share global information.
- To avoid prop drilling.
- To manage themes.
- To share authentication information.

---

# 14. React Router

## 14.1 What is React Router?

React Router is a routing library used to manage navigation between pages in React applications.

### Installation

```bash
npm install react-router
```

### Example

```tsx
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router";

function Home() {
  return <h1>Home Page</h1>;
}

function About() {
  return <h1>About Page</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
```

## 14.2 Why Do We Use React Router?

- To navigate between pages.
- To create multi-page experiences.
- To manage URL parameters.
- To organize application routes.

---

# 15. Fetching Data from APIs

## 15.1 What is an API?

An API (Application Programming Interface) allows different software systems to communicate.

A React frontend can request information from a backend API.

## 15.2 Fetch API Example

```tsx
import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data: User[] = await response.json();
        setUsers(data);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    }

    getUsers();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

## 15.3 Why Do We Fetch Data?

- To display backend information.
- To load user profiles.
- To display products.
- To communicate with databases through backend APIs.
- To submit and update application data.

---

# 16. React Fragment

## 16.1 What is a Fragment?

A Fragment allows developers to group multiple elements without adding an extra DOM element.

### Example

```tsx
function App() {
  return (
    <>
      <h1>Hello</h1>
      <p>Welcome</p>
    </>
  );
}
```

## 16.2 Why Do We Use Fragments?

- To group multiple elements.
- To avoid unnecessary DOM elements.
- To keep the HTML structure clean.

---

# 17. React Portals

## 17.1 What are Portals?

Portals allow React components to render their children into a different DOM node outside their normal parent DOM hierarchy.

### Why Do We Use Portals?

- Modals.
- Dialogs.
- Tooltips.
- Notifications.

---

# 18. React Error Boundaries

## 18.1 What are Error Boundaries?

Error Boundaries are React components that catch certain JavaScript errors in their child component trees during rendering.

### Why Do We Use Them?

- To prevent a rendering error in one part of the UI from crashing the entire application.
- To display fallback UI.
- To improve application reliability.

Error Boundaries are implemented using class components in React's standard API.

---

# 19. React Performance Optimization

## 19.1 React.memo

`React.memo` is a higher-order component that can skip re-rendering a component when its props have not changed.

### Example

```tsx
import { memo } from "react";

interface Props {
  name: string;
}

const User = memo(function User({ name }: Props) {
  return <h2>{name}</h2>;
});
```

## 19.2 Lazy Loading

Lazy loading allows components to be loaded only when they are needed.

### Example

```tsx
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Dashboard />
    </Suspense>
  );
}
```

## 19.3 Why Do We Optimize React Applications?

- To improve performance.
- To reduce unnecessary work.
- To improve loading experiences.
- To make large applications more responsive.

---

# 20. React Strict Mode

## 20.1 What is Strict Mode?

`StrictMode` is a React development feature that helps identify potential problems in an application.

### Example

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

## 20.2 Why Do We Use Strict Mode?

- To identify potential problems.
- To highlight unsafe patterns.
- To help detect missing Effect cleanup.
- To encourage better React development practices.

Strict Mode does not affect the production build.

---

# 21. React Lifecycle Concepts

React function components are commonly understood through three stages:

1. **Mount:** A component is added to the UI.
2. **Update:** A component re-renders because its state or props change.
3. **Unmount:** A component is removed from the UI.

Understanding these stages helps developers understand when Effects run and when cleanup is needed.

---

# 22. React Best Practices

1. Use reusable components.
2. Keep components focused on clear responsibilities.
3. Use meaningful component and variable names.
4. Use TypeScript interfaces or types for data structures.
5. Avoid directly modifying state.
6. Use stable keys when rendering lists.
7. Keep Hooks at the top level.
8. Clean up Effects when necessary.
9. Avoid unnecessary state.
10. Keep API logic organized.
11. Use accessible HTML elements.
12. Optimize only when there is a real performance need.

---

# 23. Recommended Learning Roadmap

Follow this order when learning and teaching React:

### Level 1: React Fundamentals
- Introduction to React
- Project setup
- JSX and TSX
- Components
- Props
- State
- Events
- Conditional rendering
- Lists and keys

### Level 2: React Hooks
- useState
- useEffect
- useContext
- useRef
- useReducer
- useMemo
- useCallback
- Custom Hooks

### Level 3: Intermediate React
- Forms
- Context API
- React Router
- API integration
- Error handling
- Component composition

### Level 4: Advanced React
- Performance optimization
- React.memo
- Lazy loading
- Suspense
- Portals
- Error Boundaries
- Concurrent UI features

### Level 5: Real Projects
- Todo Application
- Weather Application
- Authentication UI
- E-commerce Frontend
- Dashboard Application
- Full-Stack React Application

---

# 24. Final Summary

React is a JavaScript library for building interactive user interfaces.

Its main concepts include components, props, state, events, Hooks, context, routing, and API integration.

Understanding these concepts helps developers build reusable, maintainable, and scalable applications.

The best way to learn React is to understand each concept, practice it with small examples, and then combine the concepts to build real-world applications.



# 7. Installing React with TypeScript

## 7.1 Requirements

Before installing React with TypeScript, you need:

- **Node.js:** Allows you to run JavaScript outside the browser.
- **npm:** A package manager that comes with Node.js. It helps install and manage project dependencies.
- **VS Code:** A code editor for writing and managing your code.

### Check Node.js and npm

Open your terminal (PowerShell or VS Code Terminal) and run:

```bash
node -v
npm -v
```

If both commands display version numbers, Node.js and npm are installed correctly.

If not, install Node.js from:

https://nodejs.org/

---

## 7.2 Create a React + TypeScript Project Using Vite

Vite is a frontend build tool that provides a fast development environment for React applications.

### Step 1: Create a Project

Run:

```bash
npm create vite@latest react-typescript-learning -- --template react-ts
```

Explanation:

- `npm create vite@latest` creates a new Vite project.
- `react-typescript-learning` is the project name.
- `--template react-ts` selects React with TypeScript.

### Step 2: Navigate into the Project

```bash
cd react-typescript-learning
```

### Step 3: Install Dependencies

```bash
npm install
```

This installs the packages required by the project, including React, React DOM, TypeScript, and Vite.

### Step 4: Start the Development Server

```bash
npm run dev
```

Vite will display a local development URL, usually:

```text
http://localhost:5173/
```

Open the URL in your browser to see your React application.

---

## 7.3 Understanding the Project Structure

```text
react-typescript-learning/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── node_modules/
```

### Important Files

| File | Purpose |
|---|---|
| `App.tsx` | Main React component |
| `main.tsx` | Entry point of the React application |
| `App.css` | Styles for the App component |
| `index.css` | Global CSS styles |
| `package.json` | Project dependencies and scripts |
| `tsconfig.json` | TypeScript configuration |
| `vite.config.ts` | Vite configuration |
| `node_modules/` | Installed project dependencies |

---

## 7.4 Important npm Commands

| Command | Purpose |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Build the application for production |
| `npm run preview` | Preview the production build |
| `npm run` | Display available npm scripts |

---

## 7.5 Installing Additional TypeScript Packages

When working with React and TypeScript, you may need these development dependencies in some projects:

```bash
npm install -D @types/react @types/react-dom
```

Note: The Vite `react-ts` template already includes the necessary React TypeScript types, so you do not need to install them again in a newly created project.

---

## 7.6 Important Note

React and TypeScript are not installed globally for every project using this setup.

Each project has its own dependencies managed through `package.json` and `node_modules`.

You can create multiple React + TypeScript projects on the same computer.