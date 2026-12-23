package com.plogpatrol.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.plogpatrol.model.Goods;
import com.plogpatrol.service.GoodsService;

@RestController
@RequestMapping("/api/goods")
@CrossOrigin(origins = "http://localhost:5173")
public class GoodsController {

    private final GoodsService service;

    public GoodsController(GoodsService service) {
        this.service = service;
    }

    @GetMapping
    public List<Goods> getAll() {
        return service.getAllGoods();
    }

    @PostMapping
    public Goods create(@RequestBody Goods goods) {
        return service.saveGoods(goods);
    }
}
