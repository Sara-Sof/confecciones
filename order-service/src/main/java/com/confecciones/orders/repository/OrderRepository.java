package com.confecciones.orders.repository;

import com.confecciones.orders.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserId(Long userId);
    List<Order> findByStatus(String status);
    List<Order> findByCustomerId(Long customerId);

    // Calcula ingresos solo de pedidos TERMINADOS
    @Query("SELECT SUM(o.totalAmount) FROM Order o WHERE o.status = 'TERMINADO'")
    BigDecimal calculateTotalIncome();
}