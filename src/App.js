import { useState } from "react";
import Funcionarios from "./Funcionarios";
import Menu from "./Menu";
import Login from "./Login";

function App() {
  // Estado que controla se o usuário está logado
  const [logado, setLogado] = useState(false);
  // Se NÃO estiver logado → mostra a tela de login
  if (!logado) {
    return <Login onLogin={() => setLogado(true)} />;
  }
  // Se estiver logado → mostra o sistema
  return (
    <>
      {/* Menu superior com botão de logout */}
      <Menu onLogout={() => setLogado(false)} />
      {/* Conteúdo principal */}
      <Funcionarios/>
    </>
  );
}
export default App;