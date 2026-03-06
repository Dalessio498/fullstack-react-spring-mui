package br.com.senai.ReactLogin.Controller;

import br.com.senai.ReactLogin.Model.Funcionario;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class FuncionarioController {

    @GetMapping("/api/funcionarios")
    public List<Funcionario> listar() {
        return List.of(
                new Funcionario(1, "Carlos Silva", "Analista", 4500),
                new Funcionario(2, "Mariana Souza", "Gerente", 7500),
                new Funcionario(3, "João Pereira", "Desenvolvedor", 5200),
                new Funcionario(4, "Ana Costa", "Designer", 4100),
                new Funcionario(5, "Lucas Fernandes", "Suporte Técnico", 3200),
                new Funcionario(6, "Patricia Alves", "RH", 3900),
                new Funcionario(7, "Ricardo Mendes", "Coordenador", 6800),
                new Funcionario(8, "Fernanda Lima", "Estagiária", 1800)
        );
    }
}
