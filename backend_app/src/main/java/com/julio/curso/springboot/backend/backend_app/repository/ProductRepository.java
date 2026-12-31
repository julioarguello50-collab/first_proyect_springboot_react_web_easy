package com.julio.curso.springboot.backend.backend_app.repository;

import org.springframework.data.repository.CrudRepository;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;
import org.springframework.web.bind.annotation.CrossOrigin;

import com.julio.curso.springboot.backend.backend_app.entities.Product;

@CrossOrigin(origins = "http://localhost:5173")
@RepositoryRestResource(path="products")
public interface ProductRepository extends CrudRepository<Product,Long>{
    
}
