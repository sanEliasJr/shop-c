package com.api.shopcart.dtos.request;

public record RegisterUserRequestDTO(
		String name,
		String email,
		String password
		) {

}
