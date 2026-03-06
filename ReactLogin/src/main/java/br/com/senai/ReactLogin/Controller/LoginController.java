package br.com.senai.ReactLogin.Controller;

import br.com.senai.ReactLogin.Model.LoginDTO;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class LoginController {

    @PostMapping("/api/login")
    public boolean login(@RequestBody LoginDTO dto) {
        return "admin".equals(dto.getUsuario()) && "123".equals(dto.getSenha());
    }
}
