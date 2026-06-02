//这里是新的日志系统数据库DAO的操作方法
package com.example.demo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
//下面的Integer是主键的类型
public interface LogRepository extends JpaRepository<Log,Integer> {
	List<Log> findByUserId(Integer user_id);
}
