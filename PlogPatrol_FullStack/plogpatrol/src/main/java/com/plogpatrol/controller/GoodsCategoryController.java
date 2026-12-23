package com.plogpatrol.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.plogpatrol.model.GoodsCategory;
import com.plogpatrol.service.GoodsCategoryService;

@RestController
@RequestMapping("/api/goods-categories")
@CrossOrigin(origins = "http://localhost:5173")
public class GoodsCategoryController {

    private final GoodsCategoryService service;

    public GoodsCategoryController(GoodsCategoryService service) {
        this.service = service;
    }

    @GetMapping
    public List<GoodsCategory> getAll() {
        return service.getAllCategories();
    }

    @PostMapping
    public GoodsCategory create(@RequestBody GoodsCategory category) {
        return service.saveCategory(category);
    }
}
