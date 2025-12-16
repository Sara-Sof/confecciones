package com.confecciones.orders.controller;

import com.confecciones.orders.dto.CustomerDTO;
import com.confecciones.orders.dto.OrderDTO;
import com.confecciones.orders.dto.OrderItemDTO;
import com.confecciones.orders.model.Customer;
import com.confecciones.orders.model.Order;
import com.confecciones.orders.model.OrderItem;
import com.confecciones.orders.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    private OrderDTO toDTO(Order order) {
        List<OrderItemDTO> itemsDTO = order.getItems() != null ? order.getItems().stream()
                .map(item -> new OrderItemDTO(
                        item.getId(),
                        item.getProductId(),
                        null, // productName - se puede obtener desde product-service si es necesario
                        item.getQuantity(),
                        item.getSize(),
                        item.getColor(),
                        item.getPrice(),
                        item.getTotal()))
                .collect(Collectors.toList()) : List.of();

        CustomerDTO customerDTO = null;
        if (order.getCustomer() != null) {
            customerDTO = new CustomerDTO(
                    order.getCustomer().getId(),
                    order.getCustomer().getName(),
                    order.getCustomer().getPhone(),
                    order.getCustomer().getAddress(),
                    order.getCustomer().getRegistrationDate());
        }

        return new OrderDTO(
                order.getId(),
                order.getOrderDate(),
                customerDTO,
                order.getUserId(),
                order.getTotalAmount(),
                order.getStatus(),
                order.getPaymentMethod(),
                order.getCreatedAt(),
                itemsDTO);
    }

    private Order toEntity(OrderDTO dto) {
        Order order = new Order();
        order.setId(dto.getId());
        order.setOrderDate(dto.getOrderDate() != null ? dto.getOrderDate() : LocalDate.now());
        order.setUserId(dto.getUserId());
        order.setTotalAmount(dto.getTotalAmount());
        order.setStatus(dto.getStatus());
        order.setPaymentMethod(dto.getPaymentMethod());

        // Manejar cliente
        if (dto.getCustomer() != null) {
            if (dto.getCustomer().getId() != null) {
                // Cliente existente
                orderService.getCustomerById(dto.getCustomer().getId())
                        .ifPresent(order::setCustomer);
            } else if (dto.getCustomer().getName() != null && !dto.getCustomer().getName().isEmpty()) {
                // Crear o buscar cliente por nombre
                Customer customer = orderService.getAllCustomers().stream()
                        .filter(c -> c.getName().equalsIgnoreCase(dto.getCustomer().getName()))
                        .findFirst()
                        .orElseGet(() -> {
                            Customer newCustomer = new Customer();
                            newCustomer.setName(dto.getCustomer().getName());
                            newCustomer.setPhone(dto.getCustomer().getPhone());
                            newCustomer.setAddress(dto.getCustomer().getAddress());
                            return orderService.createOrUpdateCustomer(newCustomer);
                        });
                order.setCustomer(customer);
            }
        }

        // Manejar items
        if (dto.getItems() != null) {
            List<OrderItem> items = dto.getItems().stream()
                    .map(itemDTO -> {
                        OrderItem item = new OrderItem();
                        item.setId(itemDTO.getId());
                        item.setProductId(itemDTO.getProductId());
                        item.setQuantity(itemDTO.getQuantity());
                        item.setSize(itemDTO.getSize());
                        item.setColor(itemDTO.getColor());
                        item.setPrice(itemDTO.getPrice());
                        item.setOrder(order);
                        return item;
                    })
                    .collect(Collectors.toList());
            order.setItems(items);
        }

        return order;
    }

    private CustomerDTO toCustomerDTO(Customer customer) {
        return new CustomerDTO(
                customer.getId(),
                customer.getName(),
                customer.getPhone(),
                customer.getAddress(),
                customer.getRegistrationDate()); // Ya es LocalDateTime
    }

    @GetMapping
    public List<OrderDTO> getAllOrders() {
        return orderService.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrderDTO> getOrderById(@PathVariable Long id) {
        return orderService.findById(id)
                .map(order -> ResponseEntity.ok(toDTO(order)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createOrder(@RequestBody OrderDTO orderDTO) {
        try {
            Order order = toEntity(orderDTO);
            Order created = orderService.createOrder(order);
            return ResponseEntity.ok(toDTO(created));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<OrderDTO> updateOrder(@PathVariable Long id, @RequestBody OrderDTO orderDTO) {
        return orderService.findById(id)
                .map(existingOrder -> {
                    Order order = toEntity(orderDTO);
                    order.setId(id);
                    Order updated = orderService.updateOrder(order);
                    return ResponseEntity.ok(toDTO(updated));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrder(@PathVariable Long id) {
        orderService.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // Customer endpoints
    @GetMapping("/customers")
    public List<CustomerDTO> getAllCustomers() {
        return orderService.getAllCustomers().stream()
                .map(this::toCustomerDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/customers/{id}")
    public ResponseEntity<CustomerDTO> getCustomerById(@PathVariable Long id) {
        return orderService.getCustomerById(id)
                .map(customer -> ResponseEntity.ok(toCustomerDTO(customer)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/customers")
    public CustomerDTO createCustomer(@RequestBody CustomerDTO customerDTO) {
        Customer customer = new Customer();
        customer.setName(customerDTO.getName());
        customer.setPhone(customerDTO.getPhone());
        customer.setAddress(customerDTO.getAddress());
        Customer created = orderService.createOrUpdateCustomer(customer);
        return toCustomerDTO(created);
    }

    @PutMapping("/customers/{id}")
    public ResponseEntity<CustomerDTO> updateCustomer(@PathVariable Long id, @RequestBody CustomerDTO customerDTO) {
        return orderService.getCustomerById(id)
                .map(existingCustomer -> {
                    existingCustomer.setName(customerDTO.getName());
                    existingCustomer.setPhone(customerDTO.getPhone());
                    existingCustomer.setAddress(customerDTO.getAddress());
                    Customer updated = orderService.createOrUpdateCustomer(existingCustomer);
                    return ResponseEntity.ok(toCustomerDTO(updated));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/customers/{id}")
    public ResponseEntity<Void> deleteCustomer(@PathVariable Long id) {
        orderService.deleteCustomer(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<OrderDTO> updateOrderStatus(@PathVariable Long id,
            @RequestBody java.util.Map<String, String> body) {
        String status = body.get("status");
        if (status == null) {
            return ResponseEntity.badRequest().build();
        }
        try {
            Order updated = orderService.updateOrderStatus(id, status);
            return ResponseEntity.ok(toDTO(updated));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/income")
    public ResponseEntity<java.math.BigDecimal> getTotalIncome() {
        return ResponseEntity.ok(orderService.calculateTotalIncome());
    }
}
