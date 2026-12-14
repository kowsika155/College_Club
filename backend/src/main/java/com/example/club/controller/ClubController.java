package com.example.club.controller;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import com.example.club.model.Club;
import com.example.club.service.ClubService;

@RestController
@RequestMapping("/api/clubs")
public class ClubController {
    private final ClubService clubService;

    public ClubController(ClubService clubService) {
        this.clubService = clubService;
    }

    @GetMapping
    public ResponseEntity<List<Club>> getAllClubs() {
        return ResponseEntity.ok(clubService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Club> getClubById(@PathVariable Long id) {
        return clubService.getById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Club> addClub(@Valid @RequestBody Club club) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(clubService.create(club));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Club> updateClub(
            @PathVariable Long id, @Valid @RequestBody Club club) {
        return clubService.update(id, club)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteClub(@PathVariable Long id) {
        if (clubService.delete(id)) {
            return ResponseEntity.ok(java.util.Map.of("message", "Club deleted"));
        }
        return ResponseEntity.notFound().build();
    }
}
