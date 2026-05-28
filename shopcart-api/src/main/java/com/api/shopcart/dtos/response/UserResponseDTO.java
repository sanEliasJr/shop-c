package com.api.shopcart.dtos.response;

import com.api.shopcart.models.User;

public record UserResponseDTO(
		Long id,
		String name,
		String email
		) {
	
	public static UserResponseDTO fromEntity(User user) {
		return new UserResponseDTO(
				user.getId(),
				user.getName(), 
				user.getEmail());
	}

}
