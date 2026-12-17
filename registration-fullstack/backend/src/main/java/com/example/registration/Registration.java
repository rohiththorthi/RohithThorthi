package com.example.registration;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Registration {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fullName;
    private String email;
    private String city;
    private String postalCode;
    private boolean emailUpdates;

    protected Registration() {}

    public Registration(String fullName, String email, String city,
                        String postalCode, boolean emailUpdates) {
        this.fullName = fullName;
        this.email = email;
        this.city = city;
        this.postalCode = postalCode;
        this.emailUpdates = emailUpdates;
    }

    public void updateFrom(RegistrationRequest request) {
        this.fullName = request.fullName();
        this.email = request.email();
        this.city = request.city();
        this.postalCode = request.postalCode();
        this.emailUpdates = request.emailUpdates();
    }

    public Long getId() { return id; }
    public String getFullName() { return fullName; }
    public String getEmail() { return email; }
    public String getCity() { return city; }
    public String getPostalCode() { return postalCode; }
    public boolean isEmailUpdates() { return emailUpdates; }
}
