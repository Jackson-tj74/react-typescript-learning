# Complete TypeScript Developer Notes

# 1. Introduction to TypeScript

## 1.1 What is TypeScript?

TypeScript is a programming language developed and maintained by Microsoft.

It is built on top of JavaScript and adds static typing and other development features.

TypeScript helps developers write more predictable, readable, and maintainable code.

TypeScript code is compiled into JavaScript before it runs in browsers or standard JavaScript environments.

## 1.2 Why Do We Use TypeScript?

- To detect type-related errors during development.
- To improve code readability.
- To make large applications easier to maintain.
- To provide better autocomplete in code editors.
- To define the structure of data.
- To make collaboration between developers easier.

## 1.3 How Does TypeScript Work?

TypeScript checks your code against its type definitions.

When you build your application, the TypeScript compiler checks for type errors and produces JavaScript output.

Example:

```typescript
let username: string = "Jackson";

username = 25; // TypeScript error
```

The variable `username` expects a string, not a number.

**Important:** TypeScript type checking mainly happens during development and compilation. Type annotations are removed from the generated JavaScript and do not automatically validate data at runtime.

---

# 2. Installing TypeScript

## 2.1 Requirements

Before installing TypeScript, install:

- Node.js
- npm
- VS Code (recommended)

Check Node.js and npm:

```bash
node -v
npm -v
```

## 2.2 Installing TypeScript Globally

You can install TypeScript globally using:

```bash
npm install -g typescript
```

Check the installed version:

```bash
tsc -v
```

`tsc` stands for TypeScript Compiler.

## 2.3 Installing TypeScript in a Project

For a project-specific installation:

```bash
npm install -D typescript
```

For React projects created using Vite's `react-ts` template, TypeScript is already configured.

## 2.4 Creating a TypeScript Configuration File

Run:

```bash
npx tsc --init
```

This creates a `tsconfig.json` file.

The file controls how TypeScript checks and compiles your project.

## 2.5 Compiling TypeScript

Create a file:

```text
app.ts
```

Example:

```typescript
const message: string = "Hello TypeScript";

console.log(message);
```

Compile it:

```bash
npx tsc app.ts
```

This generates:

```text
app.js
```

Run the generated JavaScript:

```bash
node app.js
```

---

# 3. Basic Data Types

## 3.1 What are Data Types?

Data types define the kind of values a variable can store.

TypeScript provides several built-in types.

### 3.1.1 String

Used to store text.

```typescript
let username: string = "Jackson";
let country: string = "Rwanda";
```

### 3.1.2 Number

Used to store numerical values, including integers and decimals.

```typescript
let age: number = 20;
let price: number = 150.5;
```

### 3.1.3 Boolean

Used to store `true` or `false`.

```typescript
let isLoggedIn: boolean = true;
let isAdmin: boolean = false;
```

### 3.1.4 Any

Allows a variable to hold values of any type.

```typescript
let data: any = "Hello";

data = 25;
data = true;
```

**Why use it?**

It can help when dealing with unknown types temporarily, but excessive use removes many benefits of TypeScript.

### 3.1.5 Unknown

Represents a value whose type is not yet known.

```typescript
let value: unknown = "Hello";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}
```

**Why use it?**

It is safer than `any` because TypeScript requires you to check the type before performing type-specific operations.

### 3.1.6 Null and Undefined

```typescript
let username: string | null = null;

let result: undefined = undefined;
```

- `null` represents an intentionally empty value.
- `undefined` represents a value that has not been assigned.

### 3.1.7 Void

Used for functions that do not return a meaningful value.

```typescript
function greet(): void {
  console.log("Hello Jackson");
}
```

### 3.1.8 Never

Represents values that never occur.

```typescript
function throwError(message: string): never {
  throw new Error(message);
}
```

It is useful for functions that never finish normally and for exhaustive type checking.

---

# 4. Type Inference

## 4.1 What is Type Inference?

Type inference means TypeScript automatically determines the type of a variable based on its initial value.

### Example

```typescript
let username = "Jackson";

let age = 20;
```

TypeScript understands:

- `username` is a string.
- `age` is a number.

You do not always need to specify types manually.

## 4.2 Why Do We Use Type Inference?

- To write less code.
- To keep code readable.
- To avoid unnecessary type annotations.
- To allow TypeScript to determine types automatically.

---

# 5. Arrays

## 5.1 What is an Array?

An array stores multiple values in a single variable.

### Example

```typescript
let names: string[] = ["Jackson", "John", "Mary"];

let ages: number[] = [20, 22, 25];
```

## 5.2 Alternative Array Syntax

```typescript
let names: Array<string> = ["Jackson", "John"];
```

Both syntaxes are valid.

## 5.3 Array of Objects

```typescript
interface User {
  id: number;
  name: string;
}

const users: User[] = [
  { id: 1, name: "Jackson" },
  { id: 2, name: "John" }
];
```

## 5.4 Why Do We Use Arrays?

- To store lists of data.
- To manage products or users.
- To display information using React's `.map()`.
- To organize collections of objects.

---

# 6. Objects

## 6.1 What is an Object?

An object stores related data using key-value pairs.

### Example

```typescript
const user: {
  name: string;
  age: number;
  isActive: boolean;
} = {
  name: "Jackson",
  age: 20,
  isActive: true
};
```

## 6.2 Why Do We Use Objects?

- To group related information.
- To represent users, products and orders.
- To organize structured data.
- To work with API responses.

---

# 7. Type Aliases

## 7.1 What is a Type Alias?

A type alias allows you to create a custom name for a type.

### Example

```typescript
type User = {
  name: string;
  age: number;
};

const user: User = {
  name: "Jackson",
  age: 20
};
```

## 7.2 Why Do We Use Type Aliases?

- To reuse type definitions.
- To simplify complex types.
- To make code easier to read.
- To organize application data.

## 7.3 Union Types with Type Aliases

```typescript
type Status = "pending" | "approved" | "rejected";

let applicationStatus: Status = "pending";
```

---

# 8. Interfaces

## 8.1 What is an Interface?

An interface defines the expected structure of an object.

### Example

```typescript
interface User {
  id: number;
  name: string;
  email: string;
}

const user: User = {
  id: 1,
  name: "Jackson",
  email: "jackson@example.com"
};
```

## 8.2 Why Do We Use Interfaces?

- To define object structures.
- To describe API data.
- To type React component props.
- To improve code consistency.
- To make large projects easier to maintain.

## 8.3 Optional Properties

Use `?` when a property is optional.

```typescript
interface User {
  name: string;
  age?: number;
}
```

The `age` property is not required.

## 8.4 Readonly Properties

Use `readonly` to prevent reassignment of a property through that type.

```typescript
interface User {
  readonly id: number;
  name: string;
}
```

## 8.5 Extending Interfaces

An interface can extend another interface.

```typescript
interface Person {
  name: string;
}

interface Employee extends Person {
  salary: number;
}
```

`Employee` now contains both `name` and `salary`.

---

# 9. Type vs Interface

Both `type` and `interface` can describe object structures.

| Type | Interface |
|---|---|
| Uses the `type` keyword | Uses the `interface` keyword |
| Supports union types | Does not directly declare union types |
| Supports intersections | Supports extension |
| Cannot be reopened through declaration merging | Supports declaration merging |

### Type Example

```typescript
type User = {
  name: string;
  age: number;
};
```

### Interface Example

```typescript
interface User {
  name: string;
  age: number;
}
```

**Important:** Both are useful. Choose based on the situation and keep your project consistent.

---

# 10. Functions

## 10.1 What is a Function?

A function is a reusable block of code designed to perform a specific task.

## 10.2 Function Parameters

```typescript
function greet(name: string) {
  return `Hello ${name}`;
}
```

## 10.3 Return Types

```typescript
function add(a: number, b: number): number {
  return a + b;
}
```

The `number` after the parentheses defines the return type.

## 10.4 Optional Parameters

```typescript
function greet(name: string, age?: number) {
  return age
    ? `${name} is ${age} years old`
    : `Hello ${name}`;
}
```

## 10.5 Default Parameters

```typescript
function greet(name: string = "Guest") {
  return `Hello ${name}`;
}
```

## 10.6 Arrow Functions

```typescript
const multiply = (a: number, b: number): number => {
  return a * b;
};
```

## 10.7 Why Do We Use Typed Functions?

- To define expected inputs.
- To define expected outputs.
- To reduce type-related mistakes.
- To improve code readability.

---

# 11. Union Types

## 11.1 What is a Union Type?

A union type allows a value to have one of several specified types.

### Example

```typescript
let id: string | number;

id = 10;
id = "USER-001";
```

## 11.2 Why Do We Use Union Types?

- When a value can have different types.
- When handling different API responses.
- When defining flexible function parameters.
- When representing application states.

## 11.3 Literal Union Types

```typescript
type Role = "admin" | "user" | "moderator";

let role: Role = "admin";
```

Only the specified values are allowed.

---

# 12. Intersection Types

## 12.1 What is an Intersection Type?

An intersection type combines multiple types into one.

### Example

```typescript
type Person = {
  name: string;
};

type Employee = {
  salary: number;
};

type Staff = Person & Employee;

const staff: Staff = {
  name: "Jackson",
  salary: 50000
};
```

## 12.2 Why Do We Use Intersection Types?

- To combine reusable types.
- To create more detailed object structures.
- To extend existing type definitions without changing them.

---

# 13. Enums

## 13.1 What is an Enum?

An enum defines a set of named constants.

### Example

```typescript
enum Status {
  Pending,
  Approved,
  Rejected
}

const applicationStatus = Status.Pending;
```

## 13.2 String Enums

```typescript
enum UserRole {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST"
}
```

## 13.3 Why Do We Use Enums?

- To represent a fixed set of named values.
- To improve readability.
- To avoid repeating string values.

**Note:** String literal unions are also commonly used instead of enums in modern TypeScript applications.

---

# 14. Generics

## 14.1 What are Generics?

Generics allow developers to create reusable functions, interfaces, classes and types that work with different data types while preserving type information.

### Example

```typescript
function identity<T>(value: T): T {
  return value;
}

const name = identity<string>("Jackson");
const age = identity<number>(20);
```

## 14.2 Why Do We Use Generics?

- To create reusable code.
- To preserve type safety.
- To avoid duplicating similar functions.
- To build flexible data structures.

## 14.3 Generic Interfaces

```typescript
interface ApiResponse<T> {
  data: T;
  success: boolean;
}

const response: ApiResponse<string> = {
  data: "Success",
  success: true
};
```

---

# 15. Type Assertions

## 15.1 What is a Type Assertion?

A type assertion tells TypeScript to treat a value as a specific type.

### Example

```typescript
const input = document.getElementById("email") as HTMLInputElement;

console.log(input.value);
```

## 15.2 Why Do We Use Type Assertions?

- When TypeScript cannot determine a type automatically.
- When you know more about a value than TypeScript does.
- When working with DOM elements or external libraries.

**Important:** Type assertions do not perform runtime validation or convert values into another type.

---

# 16. Type Narrowing

## 16.1 What is Type Narrowing?

Type narrowing means reducing a broad type to a more specific type using checks.

### Example

```typescript
function printValue(value: string | number) {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2));
  }
}
```

## 16.2 Common Narrowing Methods

- `typeof`
- `instanceof`
- `in`
- Equality checks
- Custom type guards

## 16.3 Why Do We Use Type Narrowing?

To safely work with values that can have multiple possible types.

---

# 17. Type Guards

## 17.1 What is a Type Guard?

A type guard is a condition or function that helps TypeScript identify the specific type of a value.

### Example

```typescript
interface User {
  name: string;
}

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string"
  );
}
```

## 17.2 Why Do We Use Type Guards?

- To validate unknown data.
- To handle API responses safely.
- To identify object types.
- To improve type safety.

---

# 18. Utility Types

## 18.1 What are Utility Types?

Utility types are built-in TypeScript types that help transform existing types.

### 18.1.1 Partial

Makes all properties optional.

```typescript
interface User {
  name: string;
  email: string;
}

type UpdateUser = Partial<User>;
```

### 18.1.2 Required

Makes all properties required.

```typescript
type CompleteUser = Required<User>;
```

### 18.1.3 Readonly

Makes all properties readonly.

```typescript
type ReadOnlyUser = Readonly<User>;
```

### 18.1.4 Pick

Selects specific properties from an existing type.

```typescript
type UserName = Pick<User, "name">;
```

### 18.1.5 Omit

Removes selected properties.

```typescript
type PublicUser = Omit<User, "email">;
```

### 18.1.6 Record

Creates an object type with specified keys and value types.

```typescript
type UserRoles = Record<string, boolean>;
```

### 18.1.7 Exclude

Removes specified members from a union.

```typescript
type Status = "pending" | "approved" | "rejected";

type ActiveStatus = Exclude<Status, "rejected">;
```

### 18.1.8 Extract

Selects matching members from a union.

```typescript
type SelectedStatus = Extract<Status, "approved" | "pending">;
```

## 18.2 Why Do We Use Utility Types?

- To reuse existing types.
- To avoid repeating definitions.
- To simplify complex type transformations.
- To maintain consistent data structures.

---

# 19. Tuples

## 19.1 What is a Tuple?

A tuple is an array type with a fixed number of elements and known types at specific positions.

### Example

```typescript
let user: [string, number];

user = ["Jackson", 20];
```

## 19.2 Why Do We Use Tuples?

- To represent fixed structured data.
- To specify the type of each array position.
- To return multiple values from a function with known positions.

---

# 20. Literal Types

## 20.1 What are Literal Types?

Literal types restrict a variable to specific values.

### Example

```typescript
let direction: "left" | "right";

direction = "left";
```

## 20.2 Why Do We Use Literal Types?

- To restrict possible values.
- To represent application states.
- To define specific options.
- To prevent invalid values.

---

# 21. TypeScript Classes

## 21.1 What is a Class?

A class is a blueprint for creating objects.

### Example

```typescript
class User {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  greet(): string {
    return `Hello ${this.name}`;
  }
}

const user = new User("Jackson");

console.log(user.greet());
```

## 21.2 Access Modifiers

TypeScript supports:

- `public`: Accessible from anywhere.
- `private`: Accessible only inside the class.
- `protected`: Accessible inside the class and its subclasses.
- `readonly`: Prevents reassignment after initialization.

## 21.3 Inheritance

A class can extend another class.

```typescript
class Person {
  constructor(public name: string) {}
}

class Student extends Person {
  constructor(name: string, public course: string) {
    super(name);
  }
}
```

## 21.4 Why Do We Use Classes?

- To organize object-oriented code.
- To group data and methods.
- To reuse functionality through inheritance.
- To model complex application structures.

---

# 22. Modules and Imports

## 22.1 What are Modules?

Modules allow developers to organize code into separate files and share functionality between them.

### Export

```typescript
export const username = "Jackson";

export function greet() {
  return "Hello";
}
```

### Import

```typescript
import { username, greet } from "./user";

console.log(username);
console.log(greet());
```

## 22.2 Default Export

```typescript
export default function App() {
  return "Hello";
}
```

Import:

```typescript
import App from "./App";
```

## 22.3 Why Do We Use Modules?

- To organize code.
- To reuse functions and types.
- To separate responsibilities.
- To make large projects easier to maintain.

---

# 23. Async and Await

## 23.1 What is Async/Await?

`async` and `await` are JavaScript features supported by TypeScript that simplify working with asynchronous operations.

### Example

```typescript
async function getUsers(): Promise<string[]> {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json() as Promise<string[]>;
}
```

## 23.2 What is a Promise?

A Promise represents the eventual completion or failure of an asynchronous operation.

## 23.3 Why Do We Use Async/Await?

- To fetch API data.
- To handle asynchronous tasks.
- To make asynchronous code easier to read.
- To manage server responses.

---

# 24. TypeScript with React

## 24.1 Typing React Props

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
```

## 24.2 Typing useState

```tsx
import { useState } from "react";

function App() {
  const [username, setUsername] = useState<string>("Jackson");

  return <h1>{username}</h1>;
}
```

## 24.3 Typing Arrays in useState

```tsx
import { useState } from "react";

interface User {
  id: number;
  name: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);

  return <div>{users.length} users</div>;
}
```

## 24.4 Typing Event Handlers

```tsx
function handleChange(
  event: React.ChangeEvent<HTMLInputElement>
) {
  console.log(event.target.value);
}
```

## 24.5 Typing Form Submission

```tsx
function handleSubmit(
  event: React.FormEvent<HTMLFormElement>
) {
  event.preventDefault();
  console.log("Form submitted");
}
```

## 24.6 Typing Children

```tsx
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

function Card({ children }: CardProps) {
  return <div>{children}</div>;
}
```

## 24.7 Typing Button Props

```tsx
interface ButtonProps {
  title: string;
  onClick: () => void;
  disabled?: boolean;
}

function Button({
  title,
  onClick,
  disabled = false
}: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {title}
    </button>
  );
}
```

## 24.8 Why Use TypeScript with React?

- To type component props.
- To define state structures.
- To type event handlers.
- To improve autocomplete.
- To detect type-related errors.
- To make React applications easier to maintain.

---

# 25. TypeScript Configuration

## 25.1 What is tsconfig.json?

`tsconfig.json` is the configuration file used by TypeScript to control type checking and compilation.

### Important Options

- `strict`: Enables strict type-checking options.
- `target`: Specifies the JavaScript language version to compile to.
- `module`: Controls module output.
- `moduleResolution`: Controls how modules are resolved.
- `noEmit`: Prevents TypeScript from generating output files.
- `jsx`: Controls JSX handling.
- `skipLibCheck`: Skips checking declaration files in dependencies.

## 25.2 Why Do We Use tsconfig.json?

- To configure TypeScript.
- To enable strict checking.
- To control compilation.
- To define project settings.
- To keep team development consistent.

---

# 26. TypeScript Best Practices

1. Prefer specific types instead of `any`.
2. Use `unknown` when the type is not known.
3. Enable strict mode.
4. Reuse interfaces and type aliases.
5. Use meaningful names.
6. Avoid unnecessary type assertions.
7. Use type inference when appropriate.
8. Validate external data at runtime.
9. Keep types organized.
10. Use utility types to avoid repetition.
11. Type API responses carefully.
12. Keep React props and state properly typed.

---

# 27. Recommended Learning Roadmap

## Level 1: Fundamentals
- Introduction to TypeScript
- Installing TypeScript
- Basic data types
- Type inference
- Arrays
- Objects
- Functions

## Level 2: Intermediate
- Type aliases
- Interfaces
- Union types
- Intersection types
- Enums
- Tuples
- Literal types
- Type narrowing

## Level 3: Advanced
- Generics
- Type guards
- Utility types
- Type assertions
- Classes
- Modules
- Advanced function types

## Level 4: TypeScript with React
- Typing props
- Typing state
- Typing events
- Typing forms
- Typing Hooks
- Typing API responses
- Typing custom Hooks
- Reusable component types

## Level 5: Practical Projects
- User Management System
- Todo Application
- Authentication Interface
- Product Management Dashboard
- API Integration Project
- Full-Stack TypeScript Application

---

# 28. Final Summary

TypeScript is a programming language built on JavaScript that adds static typing and other development features.

It helps developers define data structures, detect type-related mistakes, improve code readability, and maintain larger applications.

When used with React, TypeScript helps developers build more predictable and maintainable user interfaces.

The best way to learn TypeScript is to understand each concept, practice with small examples, and gradually apply it to real-world projects.