package com.employee.poojo;
import java.util.*;
import lombok.*;
import jakarta.persistence.*;
@Getter
@Setter
@Entity
@Table(name="Details")
@NoArgsConstructor
@AllArgsConstructor
public class Employee {
@Id
@Column(name="Employee_id",unique=true)
@GeneratedValue(strategy=GenerationType.IDENTITY)
private Long eid;
@Column(name="Employee_name",length=50, nullable=false,unique=true)
private String ename;
@Column(name="Department")
@Enumerated(value=EnumType.STRING)
private Department dd;
@Column(name="Email_Id")
//@Email
private String ee;
@Column(name="Salary", nullable=false)
private int sal;

}
