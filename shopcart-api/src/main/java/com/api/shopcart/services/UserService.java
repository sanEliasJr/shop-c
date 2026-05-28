package com.api.shopcart.services;

import org.springframework.stereotype.Service;

import com.api.shopcart.dtos.request.RegisterUserRequestDTO;
import com.api.shopcart.dtos.response.UserResponseDTO;
import com.api.shopcart.models.User;
import com.api.shopcart.repositories.UserRepository;

@Service
public class UserService {
	
	private final UserRepository repository;
	
	
	public UserService(UserRepository repository) {
		this.repository = repository;
		
	}
	
	
	public UserResponseDTO register(RegisterUserRequestDTO dto) throws Exception {
		
		var existisUser = repository.existsByEmail(dto.email());
		
		if(!existisUser.isEmpty()) {
			throw new Exception("Usuário não encontrado");
		}
		
		User user = User.builder()
				.name(dto.name())
				.email(dto.email())
				.password(dto.password())
				.build();
		
		var userSaved = repository.save(user);
		
		return UserResponseDTO.fromEntity(userSaved);
		
	}
	
	

}
