package com.api.shopcart.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.api.shopcart.dtos.ApiResponseDTO;
import com.api.shopcart.dtos.request.RegisterUserRequestDTO;
import com.api.shopcart.services.UserService;

@RestController
@RequestMapping("/users")
public class UserController {
	
	private final UserService service;
	
	public UserController(UserService service) {
		this.service = service;
	}

	@PostMapping
	public ResponseEntity<ApiResponseDTO> registerUser (@RequestBody RegisterUserRequestDTO requestDTO){
		try {
			var userRegistered = service.register(requestDTO);
			return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponseDTO.success("Usuário cadastrado", requestDTO));
		} catch (Exception ex) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(ApiResponseDTO.error("Erro interno no servidor"));
		}
	}
	
}
