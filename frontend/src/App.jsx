import './App.css';
import Word from './ui/generic/Word';

export function App() {
  return (
    <>
      <h1>Parcel React App</h1>
      <p>Edit <code>src/App.tsx</code> to get started!</p>
      <Word maxLineLength = {16}>Hello World! Hello World!</Word>
    </>
  );
}
