# Custom Alert Buttons in React

## 📌 Overview
This project demonstrates how to build reusable React components using **props**, the **children prop**, and **event handlers**.  
A Toolbar component renders multiple AlertButton components, each triggering a different alert message when clicked.

---

## 🎯 Objectives
- Practice passing data using props
- Understand and use the `children` prop
- Implement event handling with `onClick`
- Demonstrate normal and edge test cases

---

## 🧱 Project Structure
src/
├── AlertButton.jsx # Reusable button component
├── Toolbar.jsx # Contains all test cases
├── App.jsx # Main app layout
├── main.jsx # Entry point
└── index.css # Styling


---

## ⚙️ Features
- Reusable `AlertButton` component
- Dynamic alert messages
- Toolbar with multiple buttons
- Styled UI for better presentation

---

## 🧪 Test Cases

### ✅ Normal Cases
| Test Case | Button | Expected Output |
|----------|--------|----------------|
| 1 | Play | "Playing music" |
| 2 | Upload | "Uploading file" |
| 3 | Delete | "Item deleted" |

### ⚠️ Edge Cases
| Test Case | Button | Expected Output |
|----------|--------|----------------|
| 4 | Empty Message | Blank alert |
| 5 | Long Message | Displays full long text |
| 6 | Special Characters | Displays symbols correctly |

---

## 🚀 How to Run

```bash
npm install
npm run dev`

Then open:
http://localhost:5173
