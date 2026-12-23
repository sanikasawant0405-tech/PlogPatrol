package com.plogpatrol.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.plogpatrol.model.Goods;

public interface GoodsRepository extends JpaRepository<Goods, Long> {
}
