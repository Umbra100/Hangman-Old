import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import App from './App';

import ActionPacket from './model/packets/baseClasses/ActionPacket';

let test = new (class extends ActionPacket {

})();

let container = document.getElementById("app");
let root = createRoot(container)
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
