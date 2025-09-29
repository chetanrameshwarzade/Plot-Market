package com.plotmarket.service.impl;

import com.plotmarket.dto.PlotResponseDTO;
import com.plotmarket.exception.ResourceNotFoundException;
import com.plotmarket.model.BookmarkedPlot;
import com.plotmarket.model.LikedPlot;
import com.plotmarket.model.Plot;
import com.plotmarket.model.User;
import com.plotmarket.repository.BookmarkedPlotRepository;
import com.plotmarket.repository.LikedPlotRepository;
import com.plotmarket.repository.PlotRepository;
import com.plotmarket.repository.UserRepository;
import com.plotmarket.service.PlotInteractionService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

@Service
public class PlotInteractionServiceImpl implements PlotInteractionService {

    @Autowired
    private LikedPlotRepository likedPlotRepository;

    @Autowired
    private BookmarkedPlotRepository bookmarkedPlotRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PlotRepository plotRepository;

    @Transactional
    @Override
    public void likePlot(String plotId, String username) {
        User user = userRepository.findByEmail(username);
        if (user == null) {
            throw new ResourceNotFoundException("User", "email", username);
        }

        boolean alreadyLiked = likedPlotRepository.findByUserIdAndPlotId(user.getId(), plotId).isPresent();
        if (!alreadyLiked) {
            Plot plot = plotRepository.findById(plotId)
                    .orElseThrow(() -> new ResourceNotFoundException("Plot", "id", plotId));

            LikedPlot likedPlot = new LikedPlot();
            likedPlot.setId(generateLikedPlotId());
            likedPlot.setUser(user);
            likedPlot.setPlot(plot);
            likedPlotRepository.save(likedPlot);
        }
    }

    @Transactional
    @Override
    public void unlikePlot(String plotId, String username) {
        User user = userRepository.findByEmail(username);
        if (user == null) {
            throw new ResourceNotFoundException("User", "email", username);
        }

        likedPlotRepository.deleteByUserIdAndPlotId(user.getId(), plotId);
    }

    @Transactional
    @Override
    public void bookmarkPlot(String plotId, String username) {
        User user = userRepository.findByEmail(username);
        if (user == null) {
            throw new ResourceNotFoundException("User", "email", username);
        }

        boolean alreadyBookmarked = bookmarkedPlotRepository.findByUserIdAndPlotId(user.getId(), plotId).isPresent();

        if (!alreadyBookmarked) {
            Plot plot = plotRepository.findById(plotId)
                    .orElseThrow(() -> new ResourceNotFoundException("Plot", "id", plotId));

            BookmarkedPlot bookmarkedPlot = new BookmarkedPlot();
            bookmarkedPlot.setId(generateBookmarkedPlotId());
            bookmarkedPlot.setUser(user);
            bookmarkedPlot.setPlot(plot);
            bookmarkedPlotRepository.save(bookmarkedPlot);
        }
    }

    @Transactional
    @Override
    public void unbookmarkPlot(String plotId, String username) {
        User user = userRepository.findByEmail(username);
        if (user == null) {
            throw new ResourceNotFoundException("User", "email", username);
        }

        bookmarkedPlotRepository.deleteByUserIdAndPlotId(user.getId(), plotId);
    }

    @Override
    public List<PlotResponseDTO> getLikedPlots(String userId) {
        return likedPlotRepository.findAllByUserId(userId)
                .stream()
                .map(liked -> mapToDTO(liked.getPlot()))
                .collect(Collectors.toList());
    }

    @Override
    public List<PlotResponseDTO> getBookmarkedPlots(String userId) {
        return bookmarkedPlotRepository.findAllByUserId(userId)
                .stream()
                .map(bookmarked -> mapToDTO(bookmarked.getPlot()))
                .collect(Collectors.toList());
    }

    private PlotResponseDTO mapToDTO(Plot plot) {
        return new PlotResponseDTO(
            plot.getId(),
            plot.getSize(),
            plot.getPrice(),
            plot.getStatus(),

            plot.getUser() != null ? plot.getUser().getName() : null,
            plot.getUser() != null ? plot.getUser().getEmail() : null,

            plot.getSubType() != null ? plot.getSubType().getName() : null,
            plot.getPlotType() != null ? plot.getPlotType().getName() : null,

            plot.getLocation() != null ? plot.getLocation().getName() : null,
            plot.getLocation() != null ? plot.getLocation().getCity() : null,
            plot.getLocation() != null ? plot.getLocation().getState() : null,
            plot.getLocation() != null ? plot.getLocation().getCountry() : null,
            plot.getLocation() != null ? plot.getLocation().getPincode() : null,
            plot.getTags(),
            plot.getAmenities()
        );
    }

    private String generateLikedPlotId() {
        String id;
        do {
            int num = 100000 + new Random().nextInt(900000);
            id = "LIK" + num;
        } while (likedPlotRepository.existsById(id));
        return id;
    }

    private String generateBookmarkedPlotId() {
        String id;
        do {
            int num = 100000 + new Random().nextInt(900000);
            id = "B" + num;
        } while (bookmarkedPlotRepository.existsById(id));
        return id;
    }
}
