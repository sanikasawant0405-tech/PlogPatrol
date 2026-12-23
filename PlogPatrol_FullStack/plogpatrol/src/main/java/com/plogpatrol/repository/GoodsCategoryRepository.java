package com.plogpatrol.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.plogpatrol.model.GoodsCategory;

public interface GoodsCategoryRepository extends JpaRepository<GoodsCategory, Long> {
}
