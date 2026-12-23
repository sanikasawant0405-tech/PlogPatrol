package com.plogpatrol.service;

import org.springframework.stereotype.Service;
import java.util.List;
import com.plogpatrol.repository.GoodsCategoryRepository;
import com.plogpatrol.model.GoodsCategory;

@Service
public class GoodsCategoryService {

    private final GoodsCategoryRepository repository;

    public GoodsCategoryService(GoodsCategoryRepository repository) {
        this.repository = repository;
    }

    public List<GoodsCategory> getAllCategories() {
        return repository.findAll();
    }

    public GoodsCategory saveCategory(GoodsCategory category) {
        return repository.save(category);
    }
}
