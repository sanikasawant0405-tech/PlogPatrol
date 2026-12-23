package com.plogpatrol.model;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Data
public class GoodsCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String description;

    @OneToMany(mappedBy = "category")
    private List<Goods> goods;
}
