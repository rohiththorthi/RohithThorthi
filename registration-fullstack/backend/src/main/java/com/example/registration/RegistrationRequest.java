package com.example.registration;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record RegistrationRequest(
        @NotBlank String fullName,
        @NotBlank @Email String email,
        @NotBlank String city,
        @NotBlank String postalCode,
        boolean emailUpdates
) {}
