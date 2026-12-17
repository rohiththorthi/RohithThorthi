package com.example.registration;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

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
        return toResponse(saved);
    }

    @Transactional(readOnly = true)
    public List<RegistrationResponse> findAll() {
        return repository.findAll(Sort.by(Sort.Direction.DESC, "id"))
                .stream()
                .map(RegistrationService::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public RegistrationResponse findById(Long id) {
        return toResponse(requireRegistration(id));
    }

    @Transactional
    public RegistrationResponse update(Long id, RegistrationRequest request) {
        Registration registration = requireRegistration(id);
        registration.updateFrom(request);
        return toResponse(repository.save(registration));
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(requireRegistration(id));
    }

    private Registration requireRegistration(Long id) {
        return repository.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Registration " + id + " not found"));
    }

    private static RegistrationResponse toResponse(Registration registration) {
        return new RegistrationResponse(
                registration.getId(),
                registration.getFullName(),
                registration.getEmail(),
                registration.getCity(),
                registration.getPostalCode(),
                registration.isEmailUpdates()
        );
    }
}
