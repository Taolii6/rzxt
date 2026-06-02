//这里是新的user表的DAO构建
package com.example.demo;

import org.springframework.data.jpa.repository.JpaRepository;

public interface userepo  extends JpaRepository<User,Integer> {
	 User findByUsername(String username);
	 

}
