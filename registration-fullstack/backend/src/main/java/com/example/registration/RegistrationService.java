package com.example.registration;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RegistrationService {
    private final RegistrationRepository repository;

    public RegistrationService(RegistrationRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public RegistrationResponse create(RegistrationRequest request) {
        Registration saved = repository.save(new Registration(
                request.fullName(),
                request.email(),
                request.city(),
                request.postalCode(),
                request.emailUpdates()
        ));
        return new RegistrationResponse(saved.getId(), saved.getFullName(), "Registration saved");
    }
}
