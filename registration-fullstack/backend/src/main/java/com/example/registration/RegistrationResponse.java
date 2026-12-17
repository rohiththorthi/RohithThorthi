package com.example.registration;

public record RegistrationResponse(
        Long id,
        String fullName,
        String email,
        String city,
        String postalCode,
        boolean emailUpdates
) {}
