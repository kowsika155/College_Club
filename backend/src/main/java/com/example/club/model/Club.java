package com.example.club.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "clubs")
public class Club {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false)
    private String name;

    @NotBlank
    @Column(nullable = false)
    private String coordinator;

    @Email
    @Column(nullable = false)
    private String contactEmail;

    @NotBlank
    @Column(nullable = false)
    private String category;

    @Column(length = 1000)
    private String description;

    public Club() {}

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getCoordinator() { return coordinator; }
    public String getContactEmail() { return contactEmail; }
    public String getCategory() { return category; }
    public String getDescription() { return description; }

    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setCoordinator(String coordinator) { this.coordinator = coordinator; }
    public void setContactEmail(String contactEmail) { this.contactEmail = contactEmail; }
    public void setCategory(String category) { this.category = category; }
    public void setDescription(String description) { this.description = description; }
}
