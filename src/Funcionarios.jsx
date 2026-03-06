import { useEffect, useState } from "react";
// Componentes visuais do MUI
import { Container, Typography, Paper, TextField } from "@mui/material";
// Componente de tabela avançada
import { DataGrid } from "@mui/x-data-grid";
function Funcionarios() {
    // Estado que armazena os dados vindos do backend
    const [funcionarios, setFuncionarios] = useState([]);
    // Estado para armazenar o texto digitado na busca
    const [busca, setBusca] = useState("");
    // useEffect executa quando o componente carrega
    // Faz a requisição para o Spring Boot
    useEffect(() => {
        fetch("http://localhost:8080/api/funcionarios")
            .then((res) => res.json())
            .then((data) => setFuncionarios(data));
    }, []);
    // Filtro de busca pelo nome do funcionario
    const funcionariosFiltrados = funcionarios.filter((funcionario) =>
        funcionario.nomeFuncionario.toLowerCase().includes(busca.toLowerCase())
    );

    // Definição das colunas da DataGrid
    const columns = [
        { field: "id", headerName: "ID", flex: 1 },
        { field: "nomeFuncionario", headerName: "Nome", flex: 2 },
        { field: "cargoFuncionario", headerName: "Cargo", flex: 2 },
        { field: "salarioFuncionario", headerName: "Salário", flex: 2 },
    ];
    return (
        <Container>
            {/* Título da página */}
            <Typography variant="h4" sx={{ mt: 4 }}>
                Lista de Funcionarios
            </Typography>
            {/* Campo de busca */}
            <TextField
                label="Buscar por nome"
                variant="outlined"
                fullWidth
                sx={{ my: 2 }}
                onChange={(e) => setBusca(e.target.value)}
            />
            {/* Paper cria efeito de cartão na tabela */}
            <Paper sx={{ height: 400 }}>
                <DataGrid
                    rows={funcionariosFiltrados} // Dados exibidos
                    columns={columns} // Colunas configuradas
                    pageSize={5} // Quantidade de linhas por página
                    rowsPerPageOptions={[5, 10]} // Opções de paginação
                    getRowId={(row) => row.id} // Define o ID único de cada linha
                />
            </Paper>
        </Container>
    );
}
export default Funcionarios;