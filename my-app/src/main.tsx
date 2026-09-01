import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './globals.css'

//Importar os objetos de rotas:
import { createBrowserRouter, RouterProvider } from 'react-router';

//Importação dos componentes de ROTAS
import EditarProdutos from './Routes/EditarProdutos/index.tsx';
import ErrorPage from './Routes/ErrorPage/index.tsx';
import Home from './Routes/Home/index.tsx';
import Produtos from './Routes/Produtos/index.tsx';
import Conteudo from './Routes/Conteudo/index.tsx';

//Montar um objeto que retorna uma props com as rotas:
const router = createBrowserRouter([
  {
    path: '/', element: <App />, errorElement: <ErrorPage />, children: [
      { path: '/', element: <Home /> },
      { path: '/produtos', element: <Produtos /> },
      { path: '/editar-produtos/:id', element: <EditarProdutos /> },
      { path: "/churros", element: <Conteudo /> }
    ]
  }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

