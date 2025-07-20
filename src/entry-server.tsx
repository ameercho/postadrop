import ReactDOMServer from 'react-dom/server';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

export function render(url: string) {
  const html = ReactDOMServer.renderToString(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
  
  return html;
}