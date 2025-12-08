package com.ems.controller;

import com.ems.entity.Department;
import com.ems.service.DepartmentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
//@CrossOrigin("*")
@RequestMapping("/departments")
@CrossOrigin(origins = "http://localhost:5173")
public class DepartmentController {

    private final DepartmentService deptService;

    public DepartmentController(DepartmentService deptService) {
        this.deptService = deptService;
    }

    @GetMapping
    public List<Department> all() {
        return deptService.getAll();
    }

    @GetMapping("/{id}")
    public Department get(@PathVariable String id) {
        return deptService.get(id);
    }

    @PostMapping
    public Department create(@RequestBody Department d) {
        return deptService.create(d);
    }

    @PutMapping("/{id}")
    public Department update(@PathVariable String id, @RequestBody Department d) {
        return deptService.update(id, d);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable String id) {
        deptService.delete(id);
    }
}
