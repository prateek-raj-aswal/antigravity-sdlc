package com.beatvault.api.service;

import com.beatvault.api.model.Product;
import com.beatvault.api.model.ProductType;
import com.beatvault.api.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final Path storageLocation;

    public ProductService(ProductRepository productRepository,
                          @Value("${app.storage.base-dir:./uploads}") String baseDir) {
        this.productRepository = productRepository;
        this.storageLocation = Paths.get(baseDir).toAbsolutePath().normalize();
        try {
            Files.createDirectories(this.storageLocation.resolve("covers"));
            Files.createDirectories(this.storageLocation.resolve("assets"));
            Files.createDirectories(this.storageLocation.resolve("previews"));
        } catch (IOException ex) {
            throw new RuntimeException("Could not create storage directories.", ex);
        }
    }

    public Product uploadProduct(String title, String description, ProductType type,
                                 Integer bpm, String key,
                                 MultipartFile coverImage, MultipartFile assetFile) {
        String assetFilename = saveFile(assetFile, "assets");
        String coverFilename = coverImage != null ? saveFile(coverImage, "covers") : null;
        String previewFilename = null;

        if (type == ProductType.BEAT) {
            previewFilename = generatePreview(assetFilename);
        }

        Product product = Product.builder()
                .title(title)
                .description(description)
                .productType(type)
                .bpm(bpm)
                .musicKey(key)
                .fileUrl("/uploads/assets/" + assetFilename)
                .coverImageUrl(coverFilename != null ? "/uploads/covers/" + coverFilename : null)
                .previewUrl(previewFilename != null ? "/uploads/previews/" + previewFilename : null)
                .build();

        return productRepository.save(product);
    }

    private String saveFile(MultipartFile file, String subDir) {
        try {
            String originalFilename = file.getOriginalFilename();
            String extension = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }
            String filename = UUID.randomUUID().toString() + extension;
            Path targetLocation = this.storageLocation.resolve(subDir).resolve(filename);
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);
            return filename;
        } catch (IOException ex) {
            throw new RuntimeException("Could not store file", ex);
        }
    }

    private String generatePreview(String originalAssetFilename) {
        try {
            Path inputPath = this.storageLocation.resolve("assets").resolve(originalAssetFilename);
            String previewFilename = "preview-" + originalAssetFilename;
            Path outputPath = this.storageLocation.resolve("previews").resolve(previewFilename);

            // Assuming a watermark.mp3 exists in the root of storageLocation
            Path watermarkPath = this.storageLocation.resolve("watermark.mp3");

            if (!Files.exists(watermarkPath)) {
                // Fallback: just copy or encode to lower bitrate if no watermark file
                ProcessBuilder pb = new ProcessBuilder(
                        "ffmpeg", "-i", inputPath.toString(),
                        "-b:a", "64k", outputPath.toString()
                );
                pb.start().waitFor();
            } else {
                ProcessBuilder pb = new ProcessBuilder(
                        "ffmpeg", "-i", inputPath.toString(),
                        "-i", watermarkPath.toString(),
                        "-filter_complex", "[0][1]amix=inputs=2:duration=first",
                        "-b:a", "64k", outputPath.toString()
                );
                pb.start().waitFor();
            }

            return previewFilename;
        } catch (Exception ex) {
            // Log and ignore if FFmpeg fails or is not installed
            System.err.println("Failed to generate preview: " + ex.getMessage());
            return null;
        }
    }
}
