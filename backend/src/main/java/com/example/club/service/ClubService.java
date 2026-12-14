package com.example.club.service;

import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;
import com.example.club.model.Club;
import com.example.club.repository.ClubRepository;

@Service
public class ClubService {
    private final ClubRepository clubRepository;

    public ClubService(ClubRepository clubRepository) {
        this.clubRepository = clubRepository;
    }

    public List<Club> getAll() {
        return clubRepository.findAll();
    }

    public Optional<Club> getById(Long id) {
        return clubRepository.findById(id);
    }

    public Club create(Club club) {
        club.setId(null);
        return clubRepository.save(club);
    }

    public Optional<Club> update(Long id, Club input) {
        return clubRepository.findById(id).map(existing -> {
            existing.setName(input.getName());
            existing.setCoordinator(input.getCoordinator());
            existing.setContactEmail(input.getContactEmail());
            existing.setCategory(input.getCategory());
            existing.setDescription(input.getDescription());
            return clubRepository.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (!clubRepository.existsById(id)) return false;
        clubRepository.deleteById(id);
        return true;
    }
}
