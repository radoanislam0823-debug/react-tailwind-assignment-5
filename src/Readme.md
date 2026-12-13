Project name: Dev Stack Builder

A simple web app where you can browse different development technologies pick the ones you like and build your own stack list

Technologies Used:
React
TypeScript
Vite
Tailwind CSS and DaisyUI
React Toastify

Key Features:
Browse Technologies: View different tech tools with details like category difficulty and rating in a responsive grid
Manage Your Stack: Add items to your stack remove single items or clear everything with one click without adding duplicates
Toast Alerts and Loading State: Shows a loading spinner while fetching data and toast messages when you add remove or clear items

React Questions and Answers:

What is JSX and why is it used in React?
JSX looks like HTML inside JavaScript code. We use it in React because it makes writing UI and components much easier to read and write instead of writing plain React.createElement calls everywhere.

What is the difference between props and state?
Props are data passed from a parent component to a child component and a child should not change them directly. State is data that lives inside a component and can change over time when the user does something which updates the UI.

What does the useState hook do and where did you use it in this project?
useState lets a component keep track of values that change like user selections or loading status. In this project I used it to store the selected technologies in stack and inside the data hook for technologies isLoading and error.

What does the useEffect hook do and why did you need it to load the JSON data?
useEffect runs side effect code after the component renders like fetching data or setting up something outside the UI. I needed it to fetch technologies.json when the app loads so the data gets fetched once and updates the state instead of running on every render.

Why does every item in a .map() list need a unique key prop?
React uses the key prop to keep track of which item in a list changed got added or got removed. Having a unique key helps React update the screen properly and avoid bugs or unnecessary re renders.

What is conditional rendering? Show one place you used it (example: the empty stack message).
Conditional rendering means showing or hiding parts of the UI based on a condition like if else or ternary operators. I used it in YourStack to show an empty stack message when stack.length === 0 and show the list of added technologies when items are there.

How do you pass data from a parent component to a child component and how does a child send something back to the parent?
To pass data down to a child you pass it as props like stack or tech. To send something back up to the parent the parent passes a function as a prop like onAddToStack or onRemoveItem and the child calls that function when an event happens.