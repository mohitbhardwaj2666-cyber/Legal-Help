import { renderToString } from 'react-dom/server';
import App from '../src/App';

export function renderPublicPage(path: string) {
  return renderToString(<App staticPath={path} />);
}
