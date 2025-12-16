package com.confecciones.orders.service;

import com.confecciones.orders.model.Customer;
import com.confecciones.orders.model.Order;
import com.confecciones.orders.model.OrderItem;
import com.confecciones.orders.repository.CustomerRepository;
import com.confecciones.orders.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Transactional
    public Order createOrder(Order order) {
        // Establecer fecha del pedido
        if (order.getOrderDate() == null) {
            order.setOrderDate(LocalDate.now());
        }

        // Establecer fecha de creación
        order.setCreatedAt(LocalDateTime.now());

        // Establecer estado inicial
        if (order.getStatus() == null || order.getStatus().isEmpty()) {
            order.setStatus("CREADA");
        }

        // Calcular totales de cada item y del pedido
        BigDecimal totalAmount = BigDecimal.ZERO;
        for (OrderItem item : order.getItems()) {
            // Calcular total del item (getTotal() calcula price * quantity)
            item.setOrder(order);

            // Sumar al total del pedido
            totalAmount = totalAmount.add(item.getTotal());
        }

        order.setTotalAmount(totalAmount);

        return orderRepository.save(order);
    }

    public List<Order> findAll() {
        return orderRepository.findAll();
    }

    public Optional<Order> findById(Long id) {
        return orderRepository.findById(id);
    }

    @Transactional
    public Order updateOrder(Order order) {
        // Recalcular totales si los items cambiaron
        if (order.getItems() != null && !order.getItems().isEmpty()) {
            BigDecimal totalAmount = BigDecimal.ZERO;
            for (OrderItem item : order.getItems()) {
                totalAmount = totalAmount.add(item.getTotal());
            }
            order.setTotalAmount(totalAmount);
        }

        return orderRepository.save(order);
    }

    @Transactional
    public void deleteById(Long id) {
        orderRepository.deleteById(id);
    }

    // Customer Management
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    public Optional<Customer> getCustomerById(Long id) {
        return customerRepository.findById(id);
    }

    @Transactional
    public Customer createOrUpdateCustomer(Customer customer) {
        if (customer.getId() == null) {
            customer.setRegistrationDate(LocalDateTime.now());
        }
        return customerRepository.save(customer);
    }

    @Transactional
    public void deleteCustomer(Long id) {
        customerRepository.deleteById(id);
    }

    @Transactional
    public Order updateOrderStatus(Long id, String status) {
        Order order = findById(id)
                .orElseThrow(() -> new RuntimeException("Orden no encontrada"));

        switch (order.getStatus()) {
            case "CREADA":
                if (!"PROCESO".equals(status)) {
                    throw new RuntimeException("Estado inválido. De CREADA solo puede pasar a PROCESO.");
                }
                break;
            case "PROCESO":
                if (!"TERMINADO".equals(status)) {
                    throw new RuntimeException("Estado inválido. De PROCESO solo puede pasar a TERMINADO.");
                }
                break;
            case "TERMINADO":
                throw new RuntimeException("La orden ya está terminada y no puede cambiar de estado.");
            default:
                throw new RuntimeException("Estado actual desconocido.");
        }

        order.setStatus(status);
        return orderRepository.save(order);
    }

    public BigDecimal calculateTotalIncome() {
        BigDecimal income = orderRepository.calculateTotalIncome();
        return income != null ? income : BigDecimal.ZERO;
    }
}
