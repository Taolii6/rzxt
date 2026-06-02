//这里是新的logs表的映射//实体类ENTITY
package com.example.demo;

import jakarta.persistence.*;


@Entity//实体类ENTITY
@Table(name="logs")
public class Log {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;
	private String content;
	private Integer userId;
	
	//getter /setter
	public Integer getId() {return id;}
	public void setId(Integer id) {this.id=id; }
	
	public String getContent() {return content;}
	public void setContent(String content) {this.content=content;}
	
	public Integer getUser_id() {return userId;}
	public void setUser_id(Integer userId) {this.userId=userId;}
}
