package com.plogpatrol.service;

import org.springframework.stereotype.Service;
import java.util.List;
import com.plogpatrol.repository.GoodsRepository;
import com.plogpatrol.model.Goods;

@Service
public class GoodsService {

    private final GoodsRepository repository;

    public GoodsService(GoodsRepository repository) {
        this.repository = repository;
    }

    public List<Goods> getAllGoods() {
        return repository.findAll();
    }

    public Goods saveGoods(Goods goods) {
        return repository.save(goods);
    }
}
