package com.confecciones.orders.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderItemDTO {
    private Long id;
    private Long productId;
    private String productName; // Para mostrar en el frontend
    private Integer quantity; // Cantidad a fabricar
    private String size; // Talla específica
    private String color; // Color específico
    private BigDecimal price; // Precio unitario
    private BigDecimal total; // Total del item
}

